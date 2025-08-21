import { Users, Award, BookOpen, Target } from "lucide-react"
import Layout from "../components/Layout"
import Card from "../components/Card"

const About = () => {
  const team = [
    {
      name: "Aziz Karimov",
      position: "Bosh direktor",
      image: "/placeholder.svg?height=300&width=300",
      description: "Ta'lim sohasida 15 yillik tajriba",
    },
    {
      name: "Malika Tosheva",
      position: "Ta'lim bo'limi rahbari",
      image: "/placeholder.svg?height=300&width=300",
      description: "Pedagogika fanlari nomzodi",
    },
    {
      name: "Bobur Aliyev",
      position: "Texnik direktor",
      image: "/placeholder.svg?height=300&width=300",
      description: "IT sohasida 12 yillik tajriba",
    },
    {
      name: "Nilufar Rahimova",
      position: "Marketing rahbari",
      image: "/placeholder.svg?height=300&width=300",
      description: "Raqamli marketing mutaxassisi",
    },
  ]

  const values = [
    {
      icon: Target,
      title: "Maqsadga yo'nalganlik",
      description: "Har bir o'quvchining individual maqsadlariga erishishiga yordam beramiz",
    },
    {
      icon: Award,
      title: "Sifat",
      description: "Eng yuqori sifatli ta'lim xizmatlarini taqdim etishga intilamiz",
    },
    {
      icon: Users,
      title: "Hamkorlik",
      description: "O'qituvchi va o'quvchi o'rtasidagi hamkorlikni rivojlantiramiz",
    },
    {
      icon: BookOpen,
      title: "Innovatsiya",
      description: "Zamonaviy texnologiyalar va o'qitish usullarini qo'llaymiz",
    },
  ]

  return (
    <Layout>
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Biz haqimizda</h1>
            <p className="text-xl text-primary-100 max-w-3xl mx-auto">
              EduMaster - bu zamonaviy ta'lim texnologiyalari va professional o'qituvchilar bilan sifatli ta'lim
              beruvchi o'quv markazi
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Bizning missiyamiz</h2>
              <p className="text-lg text-gray-600 mb-6">
                Biz har bir o'quvchiga sifatli ta'lim berish va ularning professional rivojlanishiga yordam berish uchun
                mavjudmiz. Zamonaviy texnologiyalar va innovatsion o'qitish usullari orqali bilim olish jarayonini
                qiziqarli va samarali qilamiz.
              </p>
              <p className="text-lg text-gray-600">
                Bizning maqsadimiz - O'zbekistonda ta'lim sifatini oshirish va yoshlarning kelajakdagi
                muvaffaqiyatlariga hissa qo'shishdir.
              </p>
            </div>
            <div>
              <img src="/placeholder.svg?height=400&width=500" alt="Ta'lim markazi" className="rounded-lg shadow-lg" />
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bizning qadriyatlarimiz</h2>
            <p className="text-xl text-gray-600">Biz quyidagi qadriyatlar asosida faoliyat yuritamiz</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center h-full">
                <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <value.icon className="h-8 w-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bizning jamoa</h2>
            <p className="text-xl text-gray-600">Professional va tajribali mutaxassislar jamoasi</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-32 h-32 rounded-full mx-auto mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                <p className="text-primary-600 font-medium mb-2">{member.position}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-primary-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Bizning yutuqlarimiz</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-primary-100">Yillik tajriba</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">1000+</div>
              <div className="text-primary-100">Muvaffaqiyatli bitiruvchilar</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-primary-100">Turli kurslar</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-primary-100">O'quvchilar mamnuniyati</div>
            </div>
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Bizning tariximiz</h2>
          </div>

          <div className="max-w-3xl mx-auto">
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-lg font-semibold text-primary-600">2019</span>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Tashkil etilish</h3>
                  <p className="text-gray-600">
                    EduMaster o'quv markazi Toshkent shahrida tashkil etildi va birinchi kurslar boshlandi
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-lg font-semibold text-primary-600">2020</span>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Kengayish</h3>
                  <p className="text-gray-600">Yangi kurslar qo'shildi va o'qituvchilar soni oshirildi</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-lg font-semibold text-primary-600">2021</span>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Online ta'lim</h3>
                  <p className="text-gray-600">Pandemiya davrida online ta'lim tizimi joriy etildi</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-lg font-semibold text-primary-600">2022</span>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">Yangi filial</h3>
                  <p className="text-gray-600">Samarqand shahrida ikkinchi filial ochildi</p>
                </div>
              </div>

              <div className="flex items-start">
                <div className="flex-shrink-0 w-24 text-right">
                  <span className="text-lg font-semibold text-primary-600">2024</span>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-2">CRM tizimi</h3>
                  <p className="text-gray-600">Zamonaviy CRM tizimi joriy etildi va ta'lim sifati yanada oshirildi</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  )
}

export default About
    