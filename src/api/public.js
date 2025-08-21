import api from "./config"

// Public API functions (no authentication required)
export const publicAPI = {
  // Get all courses
  getCourses: async (params = {}) => {
    try {
      const response = await api.get("/courses/", { params })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get courses" }
    }
  },

  // Get single course
  getCourse: async (id) => {
    try {
      const response = await api.get(`/courses/${id}/`)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get course" }
    }
  },

  // Get popular courses
  getPopularCourses: async () => {
    try {
      const response = await api.get("/courses/popular/")
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get popular courses" }
    }
  },

  // Send contact message
  sendContactMessage: async (messageData) => {
    try {
      const response = await api.post("/contact/", messageData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to send message" }
    }
  },

  // Get testimonials/reviews
  getTestimonials: async () => {
    try {
      const response = await api.get("/testimonials/")
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get testimonials" }
    }
  },

  // Get statistics
  getStatistics: async () => {
    try {
      const response = await api.get("/statistics/")
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get statistics" }
    }
  },
}
