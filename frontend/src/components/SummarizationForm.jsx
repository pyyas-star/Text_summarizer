import { useState } from 'react'

function SummarizationForm({ onSummarize, loading }) {
  const [text, setText] = useState('')
  const [summary, setSummary] = useState(null)
  const [copied, setCopied] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!text.trim() || loading) return

    try {
      const result = await onSummarize(text)
      setSummary(result.summary)
    } catch (error) {
      // Error handled in parent
    }
  }

  const handleCopy = async () => {
    if (!summary) return
    try {
      await navigator.clipboard.writeText(summary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error('Failed to copy:', error)
    }
  }

  const handleClear = () => {
    setText('')
    setSummary(null)
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">
          <span>✨</span>
          Summarize Text
        </h2>
        {text && (
          <button className="btn btn-icon" onClick={handleClear} title="Clear">
            ✕
          </button>
        )}
      </div>
      <div className="card-body">
        <form className="summarize-form" onSubmit={handleSubmit}>
          <div className="textarea-wrapper">
            <textarea
              className="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Paste your text here... (dialogue, article, or any text you want to summarize)"
              disabled={loading}
            />
            <span className="char-count">{text.length} chars</span>
          </div>
          
          <div className="btn-group">
            <button 
              type="submit" 
              className="btn btn-primary" 
              disabled={!text.trim() || loading || text.length < 10}
            >
              {loading ? (
                <>
                  <span className="loading-spinner"></span>
                  Summarizing...
                </>
              ) : (
                <>
                  <span>🚀</span>
                  Generate Summary
                </>
              )}
            </button>
          </div>
        </form>

        {summary && (
          <div className="result-section">
            <div className="result-box">
              <button 
                className="btn btn-icon copy-btn" 
                onClick={handleCopy}
                title={copied ? 'Copied!' : 'Copy to clipboard'}
              >
                {copied ? '✓' : '📋'}
              </button>
              <div className="result-label">Generated Summary</div>
              <p className="result-text">{summary}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SummarizationForm

