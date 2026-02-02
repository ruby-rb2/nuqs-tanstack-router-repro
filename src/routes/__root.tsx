import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { NuqsAdapter } from 'nuqs/adapters/tanstack-router'
import { ConsoleLogger } from '../components/ConsoleLogger'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
})

export const Route = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <NuqsAdapter>
        <div className="container">
          <h1 style={{ marginBottom: '20px', color: '#333' }}>
            nuqs + TanStack Router - Search Params Bug Reproduction
          </h1>

          <div className="nav">
            <Link to="/filters" search={{ color: ['red', 'blue'], size: ['M'] }}>
              Filter Page (color=red,blue & size=M)
            </Link>
            <Link to="/product" search={{ id: '123' }}>
              Product Page (id=123)
            </Link>
          </div>

          <div style={{
            background: '#fff3cd',
            padding: '15px',
            borderRadius: '4px',
            marginBottom: '20px',
            borderLeft: '4px solid #ffc107'
          }}>
            <strong>🐛 Bug Reproduction Steps:</strong>
            <ol style={{ marginTop: '10px', paddingLeft: '20px' }}>
              <li>Click "Filter Page" to navigate with filters</li>
              <li>Click "Product Page" to navigate away</li>
              <li>Click browser BACK button</li>
              <li>Watch the console - Filter page sees Product page params during unmount!</li>
            </ol>
            <p style={{ marginTop: '10px', fontSize: '14px' }}>
              <strong>With shallow: true</strong> - The bug occurs (search params bleed between pages)<br />
              <strong>Without shallow</strong> - The bug is fixed (proper transition handling)
            </p>
          </div>

          <Outlet />

          <ConsoleLogger />
        </div>
      </NuqsAdapter>
    </QueryClientProvider>
  ),
})
