import { useEffect, useState } from "react";
import { API_BASE } from "./config.js";
import AddDriverForm from "./components/AddDriverForm";
import AssignedDriver from "./components/AssignedDriver";
import CompleteRideForm from "./components/CompleteRideForm";
import DriverList from "./components/DriverList";
import MessageBanner from "./components/MessageBanner";
import RequestRideForm from "./components/RequestRideForm";
import RideList from "./components/RideList";

function App() {
  const [driverForm, setDriverForm] = useState({ name: "", x: "", y: "" });
  const [rideForm, setRideForm] = useState({
    userName: "",
    pickupX: "",
    pickupY: ""
  });
  const [completeDriverId, setCompleteDriverId] = useState("");
  const [drivers, setDrivers] = useState([]);
  const [rides, setRides] = useState([]);
  const [assignedDriver, setAssignedDriver] = useState(null);
  const [banner, setBanner] = useState({ text: "", variant: null });

  const fetchDrivers = async () => {
    const response = await fetch(`${API_BASE}/drivers`);
    const data = await response.json();
    setDrivers(data);
  };

  const fetchRides = async () => {
    const response = await fetch(`${API_BASE}/rides`);
    const data = await response.json();
    setRides(data);
  };

  const refreshAll = async () => {
    await Promise.all([fetchDrivers(), fetchRides()]);
  };

  useEffect(() => {
    refreshAll();
  }, []);

  const addDriver = async (e) => {
    e.preventDefault();
    setBanner({ text: "", variant: null });

    const response = await fetch(`${API_BASE}/add-driver`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(driverForm)
    });
    const data = await response.json();

    if (!response.ok) {
      setBanner({ text: data.error || "Failed to add driver.", variant: "error" });
      return;
    }

    setBanner({ text: "Driver added successfully.", variant: "success" });
    setDriverForm({ name: "", x: "", y: "" });
    refreshAll();
  };

  const requestRide = async (e) => {
    e.preventDefault();
    setBanner({ text: "", variant: null });
    setAssignedDriver(null);

    const response = await fetch(`${API_BASE}/request-ride`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(rideForm)
    });
    const data = await response.json();

    if (!response.ok) {
      setBanner({ text: data.error || "Failed to request ride.", variant: "error" });
      return;
    }

    setAssignedDriver(data.assignedDriver);
    setBanner({ text: "Ride requested successfully.", variant: "success" });
    setRideForm({ userName: "", pickupX: "", pickupY: "" });
    refreshAll();
  };

  const completeRide = async (e) => {
    e.preventDefault();
    setBanner({ text: "", variant: null });

    const response = await fetch(`${API_BASE}/complete-ride`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ driverId: completeDriverId })
    });
    const data = await response.json();

    if (!response.ok) {
      setBanner({ text: data.error || "Failed to complete ride.", variant: "error" });
      return;
    }

    setBanner({ text: data.message || "Ride completed.", variant: "success" });
    setCompleteDriverId("");
    refreshAll();
  };

  return (
    <div className="min-h-screen bg-gray-100 py-8">
      <div className="mx-auto max-w-4xl px-4">
        <header className="mb-8 text-center sm:text-left">
          <h1 className="text-2xl font-bold tracking-tight text-gray-900">
            Cab Assignment System
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Add drivers, request rides, and manage availability.
          </p>
        </header>

        <MessageBanner text={banner.text} variant={banner.variant} />

        <AddDriverForm form={driverForm} onChange={setDriverForm} onSubmit={addDriver} />
        <RequestRideForm form={rideForm} onChange={setRideForm} onSubmit={requestRide} />

        <AssignedDriver driver={assignedDriver} />

        <CompleteRideForm
          driverId={completeDriverId}
          onDriverIdChange={setCompleteDriverId}
          onSubmit={completeRide}
        />

        <DriverList drivers={drivers} />
        <RideList rides={rides} />
      </div>
    </div>
  );
}

export default App;
