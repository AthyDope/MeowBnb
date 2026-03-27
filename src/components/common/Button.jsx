export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'px-6 py-3 rounded-full font-semibold transition-all duration-200 cursor-pointer'
  const variants = {
    primary: 'bg-meow-primary text-white hover:opacity-90',
    secondary: 'bg-meow-secondary text-meow-dark hover:opacity-90',
    outline: 'border-2 border-meow-primary text-meow-primary hover:bg-meow-primary hover:text-white',
  }
  return (
    <button className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  )
}
