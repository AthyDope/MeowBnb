export default function SectionTitle({ title, subtitle, center = false }) {
  return (
    <div className={`mb-10 ${center ? 'text-center' : ''}`}>
      <h2 className="text-3xl font-bold text-meow-dark">{title}</h2>
      {subtitle && <p className="mt-2 text-gray-500 text-lg">{subtitle}</p>}
    </div>
  )
}
