import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => (
    <div style={{ padding: '40px', textAlign: 'center' }}>
      <h2>Welcome! 👋</h2>
      <p style={{ marginTop: '10px', color: '#666' }}>
        Click on the navigation links above to start testing
      </p>
    </div>
  ),
})
