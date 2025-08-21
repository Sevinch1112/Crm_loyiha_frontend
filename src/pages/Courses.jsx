"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { Search, Filter, Star, Clock, Users } from "lucide-react"
import Layout from "../components/Layout"
import Card from "../components/Card"
import Button from "../components/Button"
import Loader from "../components/Loader"
import { publicAPI } from "../api/public"

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("")
  const [sortBy, setSortBy] = useState("name")

  const categories = ["Barcha kategoriyalar", "Dasturlash", "Dizayn", "Marketing", "Biznes", "Tillar"]

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await publicAPI.getCourses({
          search: searchTerm,
          category: selectedCategory,
          ordering: sortBy,
        })
        setCourses(data.results || data)
      } catch (error) {
        console.error("Error fetching courses:", error)
        // Set placeholder data if API fails
        setCourses([
          {
            id: 1,
            name: "React.js Asoslari",
            description: "Zamonaviy web ilovalar yaratish uchun React.js kutubxonasini o'rganing",
            category: "Dasturlash",
            price: 500000,
            duration: "3 oy",
            students_count: 150,
            rating: 4.8,
            image: null,
          },
          {
            id: 2,
            name: "Python Dasturlash",
            description: "Python dasturlash tilining asoslaridan ilg'or darajagacha",
            category: "Dasturlash",
            price: 750000,
            duration: "4 oy",
            students_count: 200,
            rating: 4.9,
            image: null,
          },
          {
            id: 3,
            name: "UI/UX Dizayn",
            description: "Foydalanuvchi interfeysi va tajribasi dizayni asoslari",
            category: "Dizayn",
            price: 600000,
            duration: "3 oy",
            students_count: 120,
            rating: 4.7,
            image: null,
          },
          {
            id: 4,
            name: "Digital Marketing",
            description: "Raqamli marketing strategiyalari va amaliy ko'nikmalar",
            category: "Marketing",
            price: 450000,
            duration: "2 oy",
            students_count: 180,
            rating: 4.6,
            image: null,
          },
          {
            id: 5,
            name: "Ingliz tili",
            description: "Ingliz tilini boshlang'ich darajadan o'rta darajagacha",
            category: "Tillar",
            price: 300000,
            duration: "6 oy",
            students_count: 300,
            rating: 4.8,
            image: null,
          },
          {
            id: 6,
            name: "Biznes Asoslari",
            description: "O'z biznesingizni boshlash va rivojlantirish asoslari",
            category: "Biznes",
            price: 800000,
            duration: "3 oy",
            students_count: 90,
            rating: 4.5,
            image: null,
          },
        ])
      } finally {
        setLoading(false)
      }
    }

    fetchCourses()
  }, [searchTerm, selectedCategory, sortBy])

  const filteredCourses = courses.filter((course) => {
    const matchesSearch =
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory =
      selectedCategory === "" || selectedCategory === "Barcha kategoriyalar" || course.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  if (loading) {
    return (
      <Layout>
        <div className="min-h-screen flex items-center justify-center">
          <Loader size="lg" />
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Barcha Kurslar</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Professional ko'nikmalarni egallash uchun eng yaxshi kurslarni tanlang
          </p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Kurs qidirish..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="input-field pl-10 appearance-none"
              >
                {categories.map((category) => (
                  <option key={category} value={category === "Barcha kategoriyalar" ? "" : category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="input-field">
              <option value="name">Nomi bo'yicha</option>
              <option value="price">Narx bo'yicha</option>
              <option value="rating">Reyting bo'yicha</option>
              <option value="students_count">O'quvchilar soni bo'yicha</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-gray-600">{filteredCourses.length} ta kurs topildi</p>
        </div>

        {/* Courses Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <Card key={course.id} hover className="h-full">
              <img
                src={course.image || `/placeholder.svg?height=200&width=300&query=${course.name} course`}
                alt={course.name}
                className="w-full h-48 object-cover rounded-lg mb-4"
              />

              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-primary-600 font-medium bg-primary-50 px-2 py-1 rounded">
                  {course.category}
                </span>
                <div className="flex items-center">
                  <Star className="h-4 w-4 text-yellow-400 fill-current" />
                  <span className="text-sm text-gray-600 ml-1">{course.rating}</span>
                </div>
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.name}</h3>
              <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>

              <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1" />
                  {course.duration}
                </div>
                <div className="flex items-center">
                  <Users className="h-4 w-4 mr-1" />
                  {course.students_count} o'quvchi
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary-600">
                  {course.price ? `${course.price.toLocaleString()} so'm` : "Bepul"}
                </span>
                <Link to={`/courses/${course.id}`}>
                  <Button variant="primary" size="sm">
                    Batafsil
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredCourses.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-16 w-16 mx-auto" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">Kurs topilmadi</h3>
            <p className="text-gray-600">Qidiruv shartlaringizni o'zgartirib ko'ring yoki barcha kurslarni ko'ring</p>
          </div>
        )}
      </div>
    </Layout>
  )
}

export default Courses
        