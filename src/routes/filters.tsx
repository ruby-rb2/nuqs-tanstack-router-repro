import { createFileRoute } from '@tanstack/react-router'
import { parseAsArrayOf, parseAsString, useQueryState } from 'nuqs'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { addLog } from '../components/ConsoleLogger'

// Mock API call to simulate fetching products
const fetchProducts = async (filters: { color: string[], size: string[] }) => {
  addLog(`🔄 API Call - Fetching products with filters: ${JSON.stringify(filters)}`, 'info')
  await new Promise(resolve => setTimeout(resolve, 300))
  return {
    products: [
      { id: '1', name: 'T-Shirt', color: filters.color[0] || 'red', size: filters.size[0] || 'M' },
      { id: '2', name: 'Hoodie', color: filters.color[1] || 'blue', size: filters.size[0] || 'L' },
    ]
  }
}

function FiltersPageContent() {
  const renderCount = useRef(0)
  renderCount.current++

  // TOGGLE THIS TO SEE THE BUG vs FIX
  const useShallow = true // Change to false to see the fix

  const [colors, setColors] = useQueryState(
    'color',
    parseAsArrayOf(parseAsString)
      .withDefault([])
      // WITH BUG: shallow: true
      .withOptions({ history: 'push', scroll: true, shallow: useShallow })
  )

  const [sizes, setSizes] = useQueryState(
    'size',
    parseAsArrayOf(parseAsString)
      .withDefault([])
      // WITH BUG: shallow: true
      .withOptions({ history: 'push', scroll: true, shallow: useShallow })
  )

  const filters = { color: colors, size: sizes }

  // This query will be triggered when filters change
  const { data, isLoading } = useQuery({
    queryKey: ['products', filters],
    queryFn: () => fetchProducts(filters),
  })

  useEffect(() => {
    addLog(
      `🎨 Filter Page Rendered #${renderCount.current} - Filters: ${JSON.stringify(filters)}`,
      filters.color.length === 0 && filters.size.length === 0 ? 'warning' : 'info'
    )
  }, [filters.color, filters.size])

  useEffect(() => {
    return () => {
      addLog(
        `🔴 Filter Page UNMOUNTING - Current filters: ${JSON.stringify(filters)}`,
        'error'
      )
    }
  }, [filters])

  const toggleColor = (color: string) => {
    if (colors.includes(color)) {
      setColors(colors.filter(c => c !== color))
    } else {
      setColors([...colors, color])
    }
  }

  const toggleSize = (size: string) => {
    if (sizes.includes(size)) {
      setSizes(sizes.filter(s => s !== size))
    } else {
      setSizes([...sizes, size])
    }
  }

  return (
    <div className="filter-page">
      <div className="state-display">
        <h4>Current State (using shallow: {useShallow ? 'true' : 'false'})</h4>
        <pre>{JSON.stringify({ colors, sizes, renderCount: renderCount.current }, null, 2)}</pre>
      </div>

      <div className="filter-section">
        <h3>Colors</h3>
        <div className="filter-buttons">
          {['red', 'blue', 'green', 'yellow'].map(color => (
            <button
              key={color}
              className={`filter-button ${colors.includes(color) ? 'active' : ''}`}
              onClick={() => toggleColor(color)}
            >
              {color}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-section">
        <h3>Sizes</h3>
        <div className="filter-buttons">
          {['S', 'M', 'L', 'XL'].map(size => (
            <button
              key={size}
              className={`filter-button ${sizes.includes(size) ? 'active' : ''}`}
              onClick={() => toggleSize(size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {isLoading ? (
        <div className="loading">Loading products...</div>
      ) : (
        <div className="products-grid">
          {data?.products.map(product => (
            <div key={product.id} className="product-card">
              <h4>{product.name}</h4>
              <p>Color: {product.color}</p>
              <p>Size: {product.size}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export const Route = createFileRoute('/filters')({
  component: FiltersPageContent,
})
