import { createFileRoute } from '@tanstack/react-router'
import { parseAsString, useQueryState } from 'nuqs'
import { useQuery } from '@tanstack/react-query'
import { useEffect, useRef } from 'react'
import { addLog } from '../components/ConsoleLogger'

// Mock API call to simulate fetching product details
const fetchProduct = async (id: string) => {
  addLog(`🔄 API Call - Fetching product with id: ${id}`, 'info')
  await new Promise(resolve => setTimeout(resolve, 300))
  return {
    id,
    name: `Product ${id}`,
    description: 'This is a great product!',
    price: '$99.99'
  }
}

function ProductPageContent() {
  const renderCount = useRef(0)
  renderCount.current++

  const [productId] = useQueryState(
    'id',
    parseAsString
      .withDefault('123')
      .withOptions({ history: 'push' })
  )

  // This query will be triggered when productId changes
  const { data, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: () => fetchProduct(productId),
  })

  useEffect(() => {
    addLog(
      `📦 Product Page Rendered #${renderCount.current} - Product ID: ${productId}`,
      'info'
    )
  }, [productId])

  useEffect(() => {
    return () => {
      addLog(
        `🔴 Product Page UNMOUNTING - Current ID: ${productId}`,
        'error'
      )
    }
  }, [productId])

  return (
    <div className="product-page">
      <div className="state-display">
        <h4>Current State</h4>
        <pre>{JSON.stringify({ productId, renderCount: renderCount.current }, null, 2)}</pre>
      </div>

      {isLoading ? (
        <div className="loading">Loading product...</div>
      ) : (
        <div className="product-details">
          <h2>{data?.name}</h2>
          <div className="detail-row">
            <strong>ID:</strong> {data?.id}
          </div>
          <div className="detail-row">
            <strong>Description:</strong> {data?.description}
          </div>
          <div className="detail-row">
            <strong>Price:</strong> {data?.price}
          </div>
        </div>
      )}
    </div>
  )
}

export const Route = createFileRoute('/product')({
  component: ProductPageContent,
})
