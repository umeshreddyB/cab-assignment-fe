import { inputClass, primaryButtonClass } from "../formClasses";

export default function AddDriverForm({ form, onChange, onSubmit }) {
  return (
    <section className="mb-6 rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Add Driver</h2>
      <form onSubmit={onSubmit} className="flex flex-wrap items-end gap-3">
        <input
          className={inputClass}
          placeholder="Name"
          value={form.name}
          onChange={(e) => onChange({ ...form, name: e.target.value })}
          required
        />
        <input
          className={inputClass}
          type="number"
          placeholder="X"
          value={form.x}
          onChange={(e) => onChange({ ...form, x: e.target.value })}
          required
        />
        <input
          className={inputClass}
          type="number"
          placeholder="Y"
          value={form.y}
          onChange={(e) => onChange({ ...form, y: e.target.value })}
          required
        />
        <button type="submit" className={primaryButtonClass}>
          Add Driver
        </button>
      </form>
    </section>
  );
}
