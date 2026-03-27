export default function Input({ label, id, className = '', ...props }) {
  return (
    <div className="flex flex-col gap-1">
      {label && (
        <label htmlFor={id} className="text-sm font-medium text-meow-dark">
          {label}
        </label>
      )}
      <input
        id={id}
        className={`border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-meow-primary ${className}`}
        {...props}
      />
    </div>
  )
}
