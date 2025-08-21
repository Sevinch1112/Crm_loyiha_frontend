"use client"

import { useState, useEffect } from "react"
import { Users, BookOpen, CreditCard, MessageSquare, TrendingUp, Calendar } from "lucide-react"
import AdminLayout from "../../components/AdminLayout"
import StatCard from "../../components/StatCard"
import RecentActivity from "../../components/RecentActivity"
import Card from "../../components/Card"
import Button from "../../components/Button"
import Loader from "../../components/Loader"
import { adminAPI } from "../../api/admin"

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [activities, setActivities] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [statsData, activitiesData] = await Promise.all([
          adminAPI.getDashboardStats().catch(() => null),
          adminAPI.getRecentActivities().catch(() => []),
        ])

        setStats(statsData)
        setActivities(activitiesData)
      } catch (error) {
        console.error("Error fetching dashboard data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDashboardData()
  }, [])

  if (loading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <Loader size="lg" />
        </div>
      </AdminLayout>
    )
  }

  // Default stats if API fails
  const defaultStats = {
    total_users: 1250,
    total_courses: 45,
    total_payments: 89500000,
    unread_messages: 12,
    new_users_this_month: 85,
    active_courses: 38,
    pending_payments: 15,
    recent_enrollments: 156,
  }

  const currentStats = stats || defaultStats

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
            <p className="text-gray-600">Tizim holati va statistikalar</p>
          </div>
          <div className="flex items-center space-x-3">
            <Button variant="outline" size="sm">
              <Calendar className="h-4 w-4 mr-2" />
              Bugun
            </Button>
            <Button variant="primary" size="sm">
              <TrendingUp className="h-4 w-4 mr-2" />
              Hisobot
            </Button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard
            title="Jami foydalanuvchilar"
            value={currentStats.total_users?.toLocaleString() || "0"}
            change={`+${currentStats.new_users_this_month || 0} bu oy`}
            changeType="increase"
            icon={Users}
            color="primary"
          />
          <StatCard
            title="Faol kurslar"
            value={currentStats.active_courses || "0"}
            change={`${currentStats.total_courses || 0} jami`}
            changeType="neutral"
            icon={BookOpen}
            color="success"
          />
          <StatCard
            title="Jami to'lovlar"
            value={`${(currentStats.total_payments || 0).toLocaleString()} so'm`}
            change={`${currentStats.pending_payments || 0} kutilmoqda`}
            changeType="warning"
            icon={CreditCard}
            color="warning"
          />
          <StatCard
            title="Yangi xabarlar"
            value={currentStats.unread_messages || "0"}
            change="O'qilmagan"
            changeType="neutral"
            icon={MessageSquare}
            color="danger"
          />
        </div>

        {/* Charts and Activities */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chart placeholder */}
          <div className="lg:col-span-2">
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Oylik statistika</h3>
              <div className="h-64 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Grafik bu yerda ko'rsatiladi</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Recent Activities */}
          <div>
            <RecentActivity
              activities={
                activities.length > 0
                  ? activities
                  : [
                      {
                        type: "user_registered",
                        description: "Yangi foydalanuvchi ro'yxatdan o'tdi",
                        created_at: new Date().toISOString(),
                      },
                      {
                        type: "course_enrolled",
                        description: "React.js kursiga yangi o'quvchi qo'shildi",
                        created_at: new Date(Date.now() - 3600000).toISOString(),
                      },
                      {
                        type: "payment_made",
                        description: "To'lov amalga oshirildi",
                        created_at: new Date(Date.now() - 7200000).toISOString(),
                      },
                    ]
              }
            />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                <Users className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Yangi foydalanuvchi</h4>
                <p className="text-sm text-gray-500">Tizimga qo'shish</p>
              </div>
            </div>
          </Card>

          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Yangi kurs</h4>
                <p className="text-sm text-gray-500">Kurs yaratish</p>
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
                <p className="text-sm text-gray-500">Hisobotni ko'rish</p>
              </div>
            </div>
          </Card>

          <Card padding="sm" hover className="cursor-pointer">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <MessageSquare className="h-5 w-5 text-purple-600" />
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Xabarlar</h4>
                <p className="text-sm text-gray-500">Yangi xabarlar</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Recent Users Table */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">So'nggi foydalanuvchilar</h3>
            <Button variant="outline" size="sm">
              Barchasini ko'rish
            </Button>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="table-header px-6 py-3 text-left">Ism</th>
                  <th className="table-header px-6 py-3 text-left">Email</th>
                  <th className="table-header px-6 py-3 text-left">Rol</th>
                  <th className="table-header px-6 py-3 text-left">Sana</th>
                  <th className="table-header px-6 py-3 text-left">Holat</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {[
                  {
                    name: "Aziz Karimov",
                    email: "aziz@example.com",
                    role: "Student",
                    date: "2024-01-15",
                    status: "Faol",
                  },
                  {
                    name: "Malika Tosheva",
                    email: "malika@example.com",
                    role: "Teacher",
                    date: "2024-01-14",
                    status: "Faol",
                  },
                  {
                    name: "Bobur Aliyev",
                    email: "bobur@example.com",
                    role: "Student",
                    date: "2024-01-13",
                    status: "Nofaol",
                  },
                ].map((user, index) => (
                  <tr key={index}>
                    <td className="table-cell font-medium">{user.name}</td>
                    <td className="table-cell text-gray-500">{user.email}</td>
                    <td className="table-cell">
                      <span className="inline-flex px-2 py-1 text-xs font-semibold rounded-full bg-blue-100 text-blue-800">
                        {user.role}
                      </span>
                    </td>
                    <td className="table-cell text-gray-500">{user.date}</td>
                    <td className="table-cell">
                      <span
                        className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                          user.status === "Faol" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"
                        }`}
                      >
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </AdminLayout>
  )
}

export default Dashboard
