const StatCard = ({ title, value, change, changeType, icon: Icon, color = "primary" }) => {
  const colors = {
    primary: "bg-primary-500 text-primary-600",
    success: "bg-success-500 text-success-600",
    warning: "bg-warning-500 text-warning-600",
    danger: "bg-danger-500 text-danger-600",
  }

  const changeColors = {
    increase: "text-success-600",
    decrease: "text-danger-600",
    neutral: "text-gray-600",
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{value}</p>
          {change && (
            <p className={`text-sm mt-2 ${changeColors[changeType]}`}>
              {changeType === "increase" ? "↗" : changeType === "decrease" ? "↘" : "→"} {change}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`w-12 h-12 rounded-lg flex items-center justify-center bg-opacity-10 ${colors[color]}`}>
            <Icon className={`h-6 w-6 ${colors[color].split(" ")[1]}`} />
          </div>
        )}
      </div>
    </div>
  )
}

export default StatCard
