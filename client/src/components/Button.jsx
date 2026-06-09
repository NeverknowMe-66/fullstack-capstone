export default function Button({
  children,
  loading,
  ...props
}) {
  return (
    <button
      {...props}
      disabled={loading}
      className="
      w-full
      bg-blue-600
      text-white
      py-3
      rounded-lg
      "
    >
      {loading ? "Loading..." : children}
    </button>
  );
}