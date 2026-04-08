export default function AssignedDriver({ driver }) {
  if (!driver) return null;

  return (
    <section className="mb-6 rounded-xl bg-white p-6 shadow-md">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Assigned Driver</h2>
      <div className="rounded-lg border border-green-200 bg-green-50 p-4">
        <dl className="grid gap-3 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-green-800">
              Driver name
            </dt>
            <dd className="mt-0.5 text-base font-semibold text-green-900">{driver.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-green-800">
              Driver ID
            </dt>
            <dd className="mt-0.5 text-base text-green-900">{driver.id}</dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-green-800">
              Location (x, y)
            </dt>
            <dd className="mt-0.5 font-mono text-base text-green-900">
              ({driver.x}, {driver.y})
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium uppercase tracking-wide text-green-800">
              Manhattan distance
            </dt>
            <dd className="mt-0.5 text-base font-semibold text-green-900">{driver.distance}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
