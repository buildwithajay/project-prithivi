import { Link } from 'react-router-dom'

const variants = {
  primary:
    'bg-forest text-white hover:bg-forest-light border border-forest',
  secondary:
    'bg-white text-forest border border-forest hover:bg-surface',
  gold:
    'bg-gold text-forest-dark hover:bg-gold-light border border-gold',
}

export default function Button({
  children,
  variant = 'primary',
  to,
  href,
  className = '',
  ...props
}) {
  const baseClass =
    'inline-flex items-center justify-center rounded-md px-6 py-3 text-sm font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gold focus:ring-offset-2'

  const classes = `${baseClass} ${variants[variant]} ${className}`

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    )
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  )
}
