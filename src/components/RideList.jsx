export default function RideList({ rides }) {
  return (
    <section className="mb-6 rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Rides</h2>
      <div className="overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Ride ID</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">User</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Pickup</th>
              <th className="px-4 py-3 text-left font-semibold text-gray-700">Assigned driver</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 bg-white">
            {rides.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-6 text-center text-gray-500">
                  No rides yet. Request a ride above.
                </td>
              </tr>
            ) : (
              rides.map((ride) => (
                <tr key={ride.id} className="hover:bg-gray-50">
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-gray-800">
                    {ride.id}
                  </td>
                  <td className="px-4 py-3 font-medium text-gray-900">{ride.user_name}</td>
                  <td className="whitespace-nowrap px-4 py-3 font-mono text-gray-700">
                    ({ride.pickup_x}, {ride.pickup_y})
                  </td>
                  <td className="px-4 py-3 text-gray-800">
                    {ride.driver_name || "—"}{" "}
                    <span className="text-gray-500">(ID: {ride.assigned_driver_id})</span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
