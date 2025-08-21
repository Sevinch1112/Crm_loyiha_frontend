const Card = ({ children, className = "", padding = "default", shadow = "default", hover = false, ...props }) => {
  const baseClasses = "bg-white rounded-lg border border-gray-200"

  const paddings = {
    none: "",
    sm: "p-4",
    default: "p-6",
    lg: "p-8",
  }

  const shadows = {
    none: "",
    sm: "shadow-sm",
    default: "shadow-sm",
    md: "shadow-md",
    lg: "shadow-lg",
  }

  const hoverEffect = hover ? "hover:shadow-md transition-shadow duration-200" : ""

  const classes = `${baseClasses} ${paddings[padding]} ${shadows[shadow]} ${hoverEffect} ${className}`

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default Card
