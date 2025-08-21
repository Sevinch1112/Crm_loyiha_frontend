"use client"

import { useState } from "react"
import { BookOpen, Calendar, CreditCard, TrendingUp, Clock, Award } from "lucide-react"
import StudentLayout from "../../components/StudentLayout"
import StatCard from "../../components/StatCard"
import Card from "../../components/Card"
import Button from "../../components/Button"

const StudentDashboard = () => {
  const [stats, setStats] = useState({
    enrolled_courses: 2,
    completed_lessons: 24,
    upcoming_lessons: 3,
    total_payments: 1500000,
    pending_payments: 500000,
    average_grade: 4.2,
  })

  const myCourses = [
    {
      name: "React.js Asoslari",
      progress: 75,
      nextLesson: "2024-01-20 09:00",
      teacher: "Aziz Karimov",
      status: "active",
    },
    {
      name: "JavaScript Advanced",
      progress: 45,
      nextLesson: "2024-01-21 14:00",
      teacher: "Malika Tosheva",
      status: "active",
    },
  ]

  const upcomingLessons = [
    {
      time: "09:00 - 10:30",
      course: "React.js Asoslari",
      teacher: "Aziz Karimov",
      room: "Xona 101",
      date: "Bugun",
    },
    {
      time: "14:00 - 15:30",
      course: "JavaScript Advanced",
      teacher: "Malika Tosheva",
      room: "Xona 102",
      date: "Ertaga",
    },
    {
      time: "11:00 - 12:30",
      course: "React.js Asoslari",
      teacher: "Aziz Karimov",
      room: "Xona 101",
      date: "Dushanba",
    },
  ]

  const recentGrades = [
    {
      course: "React.js Asoslari",
      assignment: "Loyiha 1",
      grade: 5,
      date: "2024-01-15",
    },
    {
      course: "JavaScript Advanced",
      assignment: "Imtihon",
      grade: 4,
      date: "2024-01-12",
    },
    {
      course: "React.js Asoslari",
      assignment: "Vazifa 3",
      grade: 4,
      date: "2024-01-10",
    },
  ]

  return (
    <StudentLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">O'quvchi Dashboard</h1>
            <p className="text-gray-600">Mening o'quv jarayonim</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Jadval
            </Button>
            <Button variant="primary" size="sm">
              <CreditCard className="h-4 w-4 mr-2" />
              To'lov
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Mening kurslarim" value={stats.enrolled_courses} icon={BookOpen} color="primary" />
          <StatCard title="Tugallangan darslar" value={stats.completed_lessons} icon={Clock} color="success" />
          <StatCard title="O'rtacha baho" value={stats.average_grade.toFixed(1)} icon={Award} color="warning" />
          <StatCard
            title="Qarz miqdori"
            value={`${(stats.pending_payments / 1000).toFixed(0)}k`}
            icon={CreditCard}
            color="danger"
          />
        </div>

        {/* Course Progress and Upcoming Lessons */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* My Courses */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Mening kurslarim</h3>
            <div className="space-y-4">
              {myCourses.map((course, index) => (
                <div key={index} className="p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{course.name}</h4>
                    <span className="text-sm text-gray-600">{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                    <div className="bg-blue-600 h-2 rounded-full" style={{ width: `${course.progress}%` }}></div>
                  </div>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>O'qituvchi: {course.teacher}</span>
                    <span>Keyingi dars: {course.nextLesson}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Upcoming Lessons */}
          <Card>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Yaqinlashayotgan darslar</h3>
            <div className="space-y-3">
              {upcomingLessons.map((lesson, index) => (
                <div key={index} className="p-3 border border-gray-200 rounded-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">{lesson.course}</h4>
                      <p className="text-sm text-gray-600">
                        {lesson.teacher} • {lesson.room}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-gray-900">{lesson.time}</p>
                      <p className="text-xs text-gray-500">{lesson.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Recent Grades and Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Grades */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">So'nggi baholar</h3>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="table-header px-6 py-3 text-left">Kurs</th>
                      <th className="table-header px-6 py-3 text-left">Topshiriq</th>
                      <th className="table-header px-6 py-3 text-left">Baho</th>
                      <th className="table-header px-6 py-3 text-left">Sana</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recentGrades.map((grade, index) => (
                      <tr key={index}>
                        <td className="table-cell">{grade.course}</td>
                        <td className="table-cell">{grade.assignment}</td>
                        <td className="table-cell">
                          <span
                            className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                              grade.grade >= 4
                                ? "bg-green-100 text-green-800"
                                : grade.grade >= 3
                                  ? "bg-yellow-100 text-yellow-800"
                                  : "bg-red-100 text-red-800"
                            }`}
                          >
                            {grade.grade}
                          </span>
                        </td>
                        <td className="table-cell text-gray-500">{grade.date}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <Card padding="sm" hover className="cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <BookOpen className="h-5 w-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Kurslarim</h4>
                  <p className="text-sm text-gray-500">Batafsil ko'rish</p>
                </div>
              </div>
            </Card>

            <Card padding="sm" hover className="cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="h-5 w-5 text-green-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Dars jadvali</h4>
                  <p className="text-sm text-gray-500">Haftalik jadval</p>
                </div>
              </div>
            </Card>

            <Card padding="sm" hover className="cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
                  <CreditCard className="h-5 w-5 text-yellow-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">To'lovlar</h4>
                  <p className="text-sm text-gray-500">Hisobot va to'lov</p>
                </div>
              </div>
            </Card>

            <Card padding="sm" hover className="cursor-pointer">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="h-5 w-5 text-purple-600" />
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Baholarim</h4>
                  <p className="text-sm text-gray-500">Akademik natijalar</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </StudentLayout>
  )
}

export default StudentDashboard
