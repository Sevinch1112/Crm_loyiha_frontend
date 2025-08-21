"use client"

import { useState } from "react"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import Layout from "../components/Layout"
import Card from "../components/Card"
import Button from "../components/Button"
import Notification from "../components/Notification"
import { publicAPI } from "../api/public"

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  })
  const [loading, setLoading] = useState(false)
  const [notification, setNotification] = useState({ show: false, type: "", message: "" })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      await publicAPI.sendContactMessage(formData)
      setNotification({
        show: true,
        type: "success",
        message: "Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.",
      })
      setFormData({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      })
    } catch (error) {
      setNotification({
        show: true,
        type: "error",
        message: error.message || "Xabar yuborishda xatolik yuz berdi",
      })
    } finally {
      setLoading(false)
    }
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Manzil",
      details: ["Toshkent shahar, Chilonzor tumani", "Bunyodkor ko'chasi 1-uy"],
    },
    {
      icon: Phone,
      title: "Telefon",
      details: ["+998 90 123 45 67", "+998 91 234 56 78"],
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@edumaster.uz", "support@edumaster.uz"],
    },
    {
      icon: Clock,
      title: "Ish vaqti",
      details: ["Dushanba - Juma: 9:00 - 18:00", "Shanba: 9:00 - 14:00"],
    },
  ]

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Biz bilan bog'laning</h1>
            <p className="text-xl text-primary-100 max-w-2xl mx-auto">
              Savollaringiz bormi? Biz sizga yordam berishga tayyormiz!
            </p>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <Card>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Xabar yuborish</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Ism *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Ismingizni kiriting"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="Email manzilingiz"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Telefon raqam
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="+998 90 123 45 67"
                  />
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                    Mavzu *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="input-field"
                    placeholder="Xabar mavzusi"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Xabar *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="input-field resize-none"
                    placeholder="Xabaringizni yozing..."
                  />
                </div>

                <Button type="submit" variant="primary" size="lg" loading={loading} className="w-full">
                  <Send className="mr-2 h-5 w-5" />
                  {loading ? "Yuborilmoqda..." : "Xabar yuborish"}
                </Button>
              </form>
            </Card>
          </div>

          {/* Contact Information */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Aloqa ma'lumotlari</h2>
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <Card key={index} padding="sm">
                    <div className="flex items-start">
                      <div className="flex-shrink-0">
                        <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center">
                          <info.icon className="h-6 w-6 text-primary-600" />
                        </div>
                      </div>
                      <div className="ml-4">
                        <h3 className="text-lg font-semibold text-gray-900 mb-1">{info.title}</h3>
                        {info.details.map((detail, idx) => (
                          <p key={idx} className="text-gray-600">
                            {detail}
                          </p>
                        ))}
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            {/* Map */}
            <Card>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Bizning joylashuvimiz</h3>
              <div className="aspect-w-16 aspect-h-9 bg-gray-200 rounded-lg">
                <img
                  src="/placeholder.svg?height=300&width=400"
                  alt="Xarita"
                  className="w-full h-64 object-cover rounded-lg"
                />
              </div>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="mt-16">
          <Card>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Tez-tez so'raladigan savollar</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Kursga qanday ro'yxatdan o'tish mumkin?</h3>
                <p className="text-gray-600">
                  Kursga ro'yxatdan o'tish uchun saytimizda "Ro'yxatdan o'tish" tugmasini bosing yoki bizga qo'ng'iroq
                  qiling. Bizning mutaxassislarimiz sizga yordam berishadi.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">To'lov qanday amalga oshiriladi?</h3>
                <p className="text-gray-600">
                  To'lovni naqd, plastik karta orqali yoki bank o'tkazmasi orqali amalga oshirish mumkin. Shuningdek,
                  bo'lib to'lash imkoniyati ham mavjud.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  Kurs tugagandan keyin sertifikat beriladimi?
                </h3>
                <p className="text-gray-600">
                  Ha, kursni muvaffaqiyatli tugatgan barcha o'quvchilarga rasmiy sertifikat beriladi.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Notification */}
      <Notification
        type={notification.type}
        message={notification.message}
        isVisible={notification.show}
        onClose={() => setNotification({ ...notification, show: false })}
      />
    </Layout>
  )
}

export default Contact
