"use client"

import { useState } from "react"
import { BookOpen, Users, Calendar, ClipboardCheck, TrendingUp, Clock } from "lucide-react"
import TeacherLayout from "../../components/TeacherLayout"
import StatCard from "../../components/StatCard"
import Card from "../../components/Card"
import Button from "../../components/Button"

const TeacherDashboard = () => {
  const [stats, setStats] = useState({
    my_courses: 3,
    my_groups: 5,
    total_students: 85,
    today_lessons: 4,
    pending_attendance: 2,
    completed_lessons: 45,
  })

  const todaySchedule = [
    {
      time: "09:00 - 10:30",
      course: "React.js Asoslari",
      group: "RJS-01",
      room: "Xona 101",
      status: "upcoming",
    },
    {
      time: "11:00 - 12:30",
      course: "JavaScript Advanced",
      group: "JS-02",
      room: "Xona 102",
      status: "completed",
    },
    {
      time: "14:00 - 15:30",
      course: "React.js Asoslari",
      group: "RJS-02",
      room: "Xona 101",
      status: "upcoming",
    },
    {
      time: "16:00 - 17:30",
      course: "Node.js Backend",
      group: "NODE-01",
      room: "Xona 103",
      status: "upcoming",
    },
  ]

  const recentActivities = [
    {
      action: "Davomat belgilandi",
      course: "React.js Asoslari",
      time: "2 soat oldin",
    },
    {
      action: "Yangi vazifa berildi",
      course: "JavaScript Advanced",
      time: "4 soat oldin",
    },
    {
      action: "Baho qo'yildi",
      course: "Node.js Backend",
      time: "1 kun oldin",
    },
  ]

  return (
    <TeacherLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">O'qituvchi Dashboard</h1>
            <p className="text-gray-600">Bugungi darslar va faoliyat</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Jadval
            </Button>
            <Button variant="primary" size="sm">
              <ClipboardCheck className="h-4 w-4 mr-2" />
              Davomat
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Mening kurslarim" value={stats.my_courses} icon={BookOpen} color="success" />
          <StatCard title="Mening guruhlarim" value={stats.my_groups} icon={Users} color="primary" />
          <StatCard title="Jami o'quvchilar" value={stats.total_students} icon={TrendingUp} color="warning" />
          <StatCard title="Bugungi darslar" value={stats.today_lessons} icon={Clock} color="danger" />
        </div>

        {/* Today's Schedule and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bugungi dars jadvali</h3>
              <div className="space-y-3">
                {todaySchedule.map((lesson, index) => (
                  <div
                    key={index}
                    className={`p-4 rounded-lg border-l-4 ${
                      lesson.status === "completed"
                        ? "bg-green-50 border-green-500"
                        : lesson.status === "upcoming"
                          ? "bg-blue-50 border-blue-500"
                          : "bg-gray-50 border-gray-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{lesson.course}</h4>
                        <p className="text-sm text-gray-600">
                          {lesson.group} • {lesson.room}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-medium text-gray-900">{lesson.time}</p>
                        <span
                          className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                            lesson.status === "completed"
                              ? "bg-green-100 text-green-800"
                              : lesson.status === "upcoming"
                                ? "bg-blue-100 text-blue-800"
                                : "bg-gray-100 text-gray-800"
                          }`}
                        >
                          {lesson.status === "completed"
                            ? "Tugallangan"
                            : lesson.status === "upcoming"
                              ? "Kutilmoqda"
                              : "Bekor qilingan"}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Activities */}
          <div>
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi faoliyat</h3>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-green-500 rounded-full mt-2"></div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.course}</p>
                      <p className="text-xs text-gray-400 mt-1">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Davomat belgilash</h4>
                <p className="text-sm text-gray-500">Bugungi darslar uchun</p>
              </div>
            </div>
          </Card>

          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Vazifa berish</h4>
                <p className="text-sm text-gray-500">Yangi topshiriq</p>
              </div>
            </div>
          </Card>

          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-yellow-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Guruhlar</h4>
                <p className="text-sm text-gray-500">Boshqarish</p>
              </div>
            </div>
          </Card>

          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Hisobotlar</h4>
                <p className="text-sm text-gray-500">O'quvchilar faoliyati</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </TeacherLayout>
  )
}

export default TeacherDashboard
