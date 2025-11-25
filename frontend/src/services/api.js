import axios from 'axios'

const API_BASE_URL = 'http://localhost:8080'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

const api = {
  // Summarization
  async summarize(text) {
    const response = await apiClient.post('/predict', { text })
    return response.data
  },

  // History
  async getHistory(limit = 50, skip = 0) {
    const response = await apiClient.get('/history', { params: { limit, skip } })
    return response.data
  },

  async getHistoryItem(id) {
    const response = await apiClient.get(`/history/${id}`)
    return response.data
  },

  async deleteHistoryItem(id) {
    const response = await apiClient.delete(`/history/${id}`)
    return response.data
  },

  async clearHistory() {
    const response = await apiClient.delete('/history')
    return response.data
  },

  // Export
  async exportHistory(format = 'json') {
    const response = await apiClient.get('/export', { 
      params: { format },
      responseType: 'blob'
    })
    
    // Create download link
    const blob = new Blob([response.data], { 
      type: format === 'csv' ? 'text/csv' : 'application/json' 
    })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `summarization_history.${format}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
    
    return true
  },

  // Stats
  async getStats() {
    const response = await apiClient.get('/stats')
    return response.data
  },

  // Health check
  async healthCheck() {
    const response = await apiClient.get('/health')
    return response.data
  },
}

export default api

