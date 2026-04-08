import { inputClass, primaryButtonClass } from "../formClasses";

export default function RequestRideForm({ form, onChange, onSubmit }) {
  return (
    <section className="mb-6 rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Request Ride</h2>
      <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
        <input
          className={inputClass}
          placeholder="User name"
          value={form.userName}
          onChange={(e) => onChange({ ...form, userName: e.target.value })}
          required
        />
        <input
          className={inputClass}
          type="number"
          placeholder="Pickup X"
          value={form.pickupX}
          onChange={(e) => onChange({ ...form, pickupX: e.target.value })}
          required
        />
        <input
          className={inputClass}
          type="number"
          placeholder="Pickup Y"
          value={form.pickupY}
          onChange={(e) => onChange({ ...form, pickupY: e.target.value })}
          required
        />
        <button type="submit" className={primaryButtonClass}>
          Request Ride
        </button>
      </form>
    </section>
  );
}
