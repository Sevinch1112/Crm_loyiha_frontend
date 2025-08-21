import api from "./config"

// Admin API functions
export const adminAPI = {
  // Dashboard statistics
  getDashboardStats: async () => {
    try {
      const response = await api.get("/admin/dashboard/stats/")
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get dashboard stats" }
    }
  },

  // Recent activities
  getRecentActivities: async () => {
    try {
      const response = await api.get("/admin/dashboard/activities/")
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get recent activities" }
    }
  },

  // Users management
  getUsers: async (params = {}) => {
    try {
      const response = await api.get("/admin/users/", { params })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get users" }
    }
  },

  createUser: async (userData) => {
    try {
      const response = await api.post("/admin/users/", userData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to create user" }
    }
  },

  updateUser: async (id, userData) => {
    try {
      const response = await api.patch(`/admin/users/${id}/`, userData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to update user" }
    }
  },

  deleteUser: async (id) => {
    try {
      const response = await api.delete(`/admin/users/${id}/`)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to delete user" }
    }
  },

  // Courses management
  getCourses: async (params = {}) => {
    try {
      const response = await api.get("/admin/courses/", { params })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get courses" }
    }
  },

  createCourse: async (courseData) => {
    try {
      const response = await api.post("/admin/courses/", courseData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to create course" }
    }
  },

  updateCourse: async (id, courseData) => {
    try {
      const response = await api.patch(`/admin/courses/${id}/`, courseData)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to update course" }
    }
  },

  deleteCourse: async (id) => {
    try {
      const response = await api.delete(`/admin/courses/${id}/`)
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to delete course" }
    }
  },

  // Groups management
  getGroups: async (params = {}) => {
    try {
      const response = await api.get("/admin/groups/", { params })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get groups" }
    }
  },

  // Payments management
  getPayments: async (params = {}) => {
    try {
      const response = await api.get("/admin/payments/", { params })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get payments" }
    }
  },

  // Contact messages
  getContactMessages: async (params = {}) => {
    try {
      const response = await api.get("/admin/contact-messages/", { params })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to get contact messages" }
    }
  },

  markMessageAsRead: async (id) => {
    try {
      const response = await api.patch(`/admin/contact-messages/${id}/`, { is_read: true })
      return response.data
    } catch (error) {
      throw error.response?.data || { message: "Failed to mark message as read" }
    }
  },
}
