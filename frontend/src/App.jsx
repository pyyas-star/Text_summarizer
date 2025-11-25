import { useState, useEffect } from 'react'
import SummarizationForm from './components/SummarizationForm'
import History from './components/History'
import Toast from './components/Toast'
import api from './services/api'

function App() {
  const [history, setHistory] = useState([])
  const [stats, setStats] = useState({ total_summaries: 0, avg_input_length: 0, avg_summary_length: 0 })
  const [toast, setToast] = useState(null)
  const [loading, setLoading] = useState(false)

  // Fetch history and stats on mount
  useEffect(() => {
    fetchHistory()
    fetchStats()
  }, [])

  const fetchHistory = async () => {
    try {
      const data = await api.getHistory()
      setHistory(data)
    } catch (error) {
      showToast('Failed to fetch history', 'error')
    }
  }

  const fetchStats = async () => {
    try {
      const data = await api.getStats()
      setStats(data)
    } catch (error) {
      console.error('Failed to fetch stats:', error)
    }
  }

  const handleSummarize = async (text) => {
    setLoading(true)
    try {
      const result = await api.summarize(text)
      setHistory(prev => [result, ...prev])
      setStats(prev => ({ ...prev, total_summaries: prev.total_summaries + 1 }))
      showToast('Summary generated successfully!', 'success')
      return result
    } catch (error) {
      showToast(error.message || 'Failed to generate summary', 'error')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    try {
      await api.deleteHistoryItem(id)
      setHistory(prev => prev.filter(item => item.id !== id))
      setStats(prev => ({ ...prev, total_summaries: Math.max(0, prev.total_summaries - 1) }))
      showToast('Item deleted', 'success')
    } catch (error) {
      showToast('Failed to delete item', 'error')
    }
  }

  const handleClearHistory = async () => {
    try {
      await api.clearHistory()
      setHistory([])
      setStats({ total_summaries: 0, avg_input_length: 0, avg_summary_length: 0 })
      showToast('History cleared', 'success')
    } catch (error) {
      showToast('Failed to clear history', 'error')
    }
  }

  const handleExport = async (format) => {
    try {
      await api.exportHistory(format)
      showToast(`Exported as ${format.toUpperCase()}`, 'success')
    } catch (error) {
      showToast('Export failed', 'error')
    }
  }

  const showToast = (message, type) => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3000)
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <div className="logo">
            <div className="logo-icon">📝</div>
            <h1>Text Summarizer</h1>
          </div>
          <div className="header-stats">
            <div className="stat-item">
              <div className="stat-value">{stats.total_summaries}</div>
              <div className="stat-label">Total Summaries</div>
            </div>
            <div className="stat-item">
              <div className="stat-value">{stats.compression_ratio || '0'}x</div>
              <div className="stat-label">Compression</div>
            </div>
          </div>
        </div>
      </header>

      <main className="main-content">
        <div className="dashboard">
          <SummarizationForm onSummarize={handleSummarize} loading={loading} />
          <History 
            history={history} 
            onDelete={handleDelete} 
            onClear={handleClearHistory}
            onExport={handleExport}
          />
        </div>
      </main>

      <footer className="footer">
        Created by <strong>Yasin Ahmed Dema</strong> | 
        Powered by <a href="https://huggingface.co/sshleifer/distilbart-cnn-12-6" target="_blank" rel="noopener noreferrer">DistilBART</a> | 
        Built with FastAPI & React
      </footer>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}

export default App

