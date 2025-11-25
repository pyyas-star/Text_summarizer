import { useState } from 'react'

function History({ history, onDelete, onClear, onExport }) {
  const [showExportMenu, setShowExportMenu] = useState(false)

  const formatDate = (timestamp) => {
    const date = new Date(timestamp)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const truncateText = (text, maxLength = 100) => {
    if (text.length <= maxLength) return text
    return text.substring(0, maxLength) + '...'
  }

  return (
    <div className="card">
      <div className="card-header">
        <h2 className="card-title">
          <span>📜</span>
          History
        </h2>
        <div className="btn-group">
          {history.length > 0 && (
            <>
              <div className="export-dropdown">
                <button 
                  className="btn btn-secondary"
                  onClick={() => setShowExportMenu(!showExportMenu)}
                >
                  <span>📥</span>
                  Export
                </button>
                {showExportMenu && (
                  <div className="export-menu">
                    <button 
                      className="export-menu-item"
                      onClick={() => {
                        onExport('json')
                        setShowExportMenu(false)
                      }}
                    >
                      <span>📄</span>
                      Export as JSON
                    </button>
                    <button 
                      className="export-menu-item"
                      onClick={() => {
                        onExport('csv')
                        setShowExportMenu(false)
                      }}
                    >
                      <span>📊</span>
                      Export as CSV
                    </button>
                  </div>
                )}
              </div>
              <button 
                className="btn btn-icon"
                onClick={onClear}
                title="Clear all history"
              >
                🗑️
              </button>
            </>
          )}
        </div>
      </div>
      <div className="card-body">
        {history.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">📭</div>
            <p className="empty-state-text">
              No summaries yet. Start by entering some text!
            </p>
          </div>
        ) : (
          <div className="history-list">
            {history.map((item) => (
              <div key={item.id} className="history-item">
                <div className="history-item-header">
                  <span className="history-id">#{item.id}</span>
                  <span className="history-time">{formatDate(item.timestamp)}</span>
                </div>
                <p className="history-original">{truncateText(item.original_text)}</p>
                <p className="history-summary">{item.summary}</p>
                <div className="history-actions">
                  <button 
                    className="btn btn-icon"
                    onClick={() => navigator.clipboard.writeText(item.summary)}
                    title="Copy summary"
                  >
                    📋
                  </button>
                  <button 
                    className="btn btn-icon"
                    onClick={() => onDelete(item.id)}
                    title="Delete"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default History

