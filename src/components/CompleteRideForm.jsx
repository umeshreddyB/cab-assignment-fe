import { inputClass, primaryButtonClass } from "../formClasses";

export default function CompleteRideForm({ driverId, onDriverIdChange, onSubmit }) {
  return (
    <section className="mb-6 rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Complete Ride</h2>
      <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
        <input
          className={inputClass}
          type="number"
          placeholder="Driver ID"
          value={driverId}
          onChange={(e) => onDriverIdChange(e.target.value)}
          required
        />
        <button type="submit" className={primaryButtonClass}>
          Complete Ride
        </button>
      </form>
    </section>
  );
}
