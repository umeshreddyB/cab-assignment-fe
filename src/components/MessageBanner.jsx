export default function MessageBanner({ text, variant }) {
  if (!text) return null;

  const styles =
    variant === "error"
      ? "border-red-200 bg-red-50 text-red-800"
      : "border-green-200 bg-green-50 text-green-800";

  return (
    <div
      role="alert"
      className={`mb-6 rounded-lg border px-4 py-3 text-sm font-medium ${styles}`}
    >
      {text}
    </div>
  );
}
