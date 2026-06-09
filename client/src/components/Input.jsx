export default function Input({
  label,
  type = "text",
  register,
  name,
  error
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium">
        {label}
      </label>

      <input
        type={type}
        {...register(name)}
        className="w-full border rounded-lg p-3"
      />

      {error && (
        <p className="text-red-500 text-sm">
          {error.message}
        </p>
      )}
    </div>
  );
}