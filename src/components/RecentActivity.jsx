import { formatDistanceToNow } from "date-fns"
import { uz } from "date-fns/locale"

const RecentActivity = ({ activities = [] }) => {
  const getActivityIcon = (type) => {
    switch (type) {
      case "user_registered":
        return "👤"
      case "course_enrolled":
        return "📚"
      case "payment_made":
        return "💳"
      case "message_sent":
        return "💬"
      default:
        return "📝"
    }
  }

  const getActivityColor = (type) => {
    switch (type) {
      case "user_registered":
        return "bg-blue-100 text-blue-800"
      case "course_enrolled":
        return "bg-green-100 text-green-800"
      case "payment_made":
        return "bg-yellow-100 text-yellow-800"
      case "message_sent":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi faoliyat</h3>

      {activities.length > 0 ? (
        <div className="space-y-4">
          {activities.map((activity, index) => (
            <div key={index} className="flex items-start space-x-3">
              <div
                className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-xs ${getActivityColor(activity.type)}`}
              >
                {getActivityIcon(activity.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-900">{activity.description}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {formatDistanceToNow(new Date(activity.created_at), {
                    addSuffix: true,
                    locale: uz,
                  })}
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500">Hozircha faoliyat yo'q</p>
        </div>
      )}
    </div>
  )
}

export default RecentActivity
