import { create } from 'zustand'

type LogEntry = {
  id: number
  message: string
  type: 'info' | 'warning' | 'error'
  timestamp: string
}

type LogStore = {
  logs: LogEntry[]
  addLog: (message: string, type: LogEntry['type']) => void
  clearLogs: () => void
}

let logId = 0

const useLogStore = create<LogStore>((set) => ({
  logs: [],
  addLog: (message, type) => {
    const timestamp = new Date().toLocaleTimeString()
    set((state) => ({
      logs: [...state.logs, { id: logId++, message, type, timestamp }]
    }))
  },
  clearLogs: () => set({ logs: [] }),
}))

// Export for external use
export const addLog = (message: string, type: LogEntry['type'] = 'info') => {
  useLogStore.getState().addLog(message, type)
}

export function ConsoleLogger() {
  const { logs, clearLogs } = useLogStore()

  return (
    <div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: '20px',
        marginBottom: '10px'
      }}>
        <h3>Console Logs</h3>
        <button
          onClick={clearLogs}
          style={{
            padding: '8px 16px',
            background: '#dc3545',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Clear Logs
        </button>
      </div>

      <div className="console">
        {logs.length === 0 ? (
          <div style={{ color: '#888' }}>No logs yet. Start navigating!</div>
        ) : (
          logs.map(log => (
            <div key={log.id} className={`console-entry ${log.type}`}>
              <span style={{ color: '#888' }}>[{log.timestamp}]</span> {log.message}
            </div>
          ))
        )}
      </div>
    </div>
  )
}
