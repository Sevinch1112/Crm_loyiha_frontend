"use client"

import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { ArrowRight, BookOpen, Users, Award, Star, Play } from "lucide-react"
import Layout from "../components/Layout"
import Card from "../components/Card"
import Button from "../components/Button"
import Loader from "../components/Loader"
import { publicAPI } from "../api/public"

const Home = () => {
  const [popularCourses, setPopularCourses] = useState([])
  const [statistics, setStatistics] = useState(null)
  const [testimonials, setTestimonials] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [coursesData, statsData, testimonialsData] = await Promise.all([
          publicAPI.getPopularCourses().catch(() => []),
          publicAPI.getStatistics().catch(() => null),
          publicAPI.getTestimonials().catch(() => []),
        ])

        setPopularCourses(coursesData)
        setStatistics(statsData)
        setTestimonials(testimonialsData)
      } catch (error) {
        console.error("Error fetching data:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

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
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                Kelajagingizni
                <span className="block text-yellow-300">Bugun Boshlang</span>
              </h1>
              <p className="text-xl text-primary-100 mb-8 leading-relaxed">
                Zamonaviy ta'lim texnologiyalari va professional o'qituvchilar bilan bilim olish jarayonini yanada
                samarali va qiziqarli qiling.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/courses">
                  <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                    Kurslarni ko'rish
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-white text-white hover:bg-white hover:text-primary-600 bg-transparent"
                >
                  <Play className="mr-2 h-5 w-5" />
                  Demo ko'rish
                </Button>
              </div>
            </div>
            <div className="relative">
              <img
                src="/placeholder.svg?height=400&width=500"
                alt="Ta'lim jarayoni"
                className="rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      {statistics && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{statistics.total_students || "500+"}</div>
                <div className="text-gray-600">Faol o'quvchilar</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{statistics.total_courses || "50+"}</div>
                <div className="text-gray-600">Kurslar</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{statistics.total_teachers || "25+"}</div>
                <div className="text-gray-600">Professional o'qituvchilar</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-600 mb-2">{statistics.success_rate || "95%"}</div>
                <div className="text-gray-600">Muvaffaqiyat darajasi</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Popular Courses Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Mashhur Kurslar</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Eng ko'p talab qilinadigan va samarali kurslarimiz bilan tanishing
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {popularCourses.length > 0
              ? popularCourses.slice(0, 6).map((course) => (
                  <Card key={course.id} hover className="h-full">
                    <img
                      src={course.image || `/placeholder.svg?height=200&width=300&query=${course.name} course`}
                      alt={course.name}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary-600 font-medium">{course.category}</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">{course.rating || "4.8"}</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{course.name}</h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">{course.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">
                        {course.price ? `${course.price.toLocaleString()} so'm` : "Bepul"}
                      </span>
                      <Link to={`/courses/${course.id}`}>
                        <Button variant="outline" size="sm">
                          Batafsil
                        </Button>
                      </Link>
                    </div>
                  </Card>
                ))
              : // Placeholder courses if no data from backend
                Array.from({ length: 6 }).map((_, index) => (
                  <Card key={index} hover className="h-full">
                    <img
                      src={`/placeholder.svg?height=200&width=300&query=course ${index + 1}`}
                      alt={`Kurs ${index + 1}`}
                      className="w-full h-48 object-cover rounded-lg mb-4"
                    />
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-primary-600 font-medium">Dasturlash</span>
                      <div className="flex items-center">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-sm text-gray-600 ml-1">4.8</span>
                      </div>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {
                        [
                          "React.js Asoslari",
                          "Python Dasturlash",
                          "Web Dizayn",
                          "Mobile Dasturlash",
                          "Data Science",
                          "UI/UX Dizayn",
                        ][index]
                      }
                    </h3>
                    <p className="text-gray-600 mb-4">Professional darajada o'rganish uchun mo'ljallangan kurs</p>
                    <div className="flex items-center justify-between">
                      <span className="text-2xl font-bold text-primary-600">
                        {[500000, 750000, 600000, 800000, 900000, 650000][index].toLocaleString()} so'm
                      </span>
                      <Button variant="outline" size="sm">
                        Batafsil
                      </Button>
                    </div>
                  </Card>
                ))}
          </div>

          <div className="text-center">
            <Link to="/courses">
              <Button variant="primary" size="lg">
                Barcha kurslarni ko'rish
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Nima uchun bizni tanlashadi?</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Zamonaviy Dastur</h3>
              <p className="text-gray-600">
                Eng so'nggi texnologiyalar va bozor talablariga mos keladigan o'quv dasturlari
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Professional O'qituvchilar</h3>
              <p className="text-gray-600">Tajribali va malakali o'qituvchilar bilan sifatli ta'lim olish imkoniyati</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="h-8 w-8 text-primary-600" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Sertifikat</h3>
              <p className="text-gray-600">Kursni muvaffaqiyatli tugatganingizda rasmiy sertifikat olish imkoniyati</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      {testimonials.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">O'quvchilarimiz fikri</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.slice(0, 3).map((testimonial) => (
                <Card key={testimonial.id}>
                  <div className="flex items-center mb-4">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${i < testimonial.rating ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.message}"</p>
                  <div className="flex items-center">
                    <img
                      src={testimonial.avatar || `/placeholder.svg?height=40&width=40&query=user avatar`}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full mr-3"
                    />
                    <div>
                      <div className="font-semibold text-gray-900">{testimonial.name}</div>
                      <div className="text-sm text-gray-600">{testimonial.course}</div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-16 bg-primary-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Bugun o'qishni boshlang!</h2>
          <p className="text-xl text-primary-100 mb-8">
            Kelajagingizga sarmoya kiriting va professional ko'nikmalarni egallang
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button variant="secondary" size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Ro'yxatdan o'tish
              </Button>
            </Link>
            <Link to="/contact">
              <Button
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white hover:text-primary-600 bg-transparent"
              >
                Aloqa
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default Home
