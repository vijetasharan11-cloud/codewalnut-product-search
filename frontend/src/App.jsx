
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(0)
  const [data, setData] = useState({
    items: [],
    page: 0,
    size: 10,
    total: 0,
    totalPages: 0,
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    const timer = setTimeout(async () => {
      setLoading(true)
      setError('')

      try {
        const params = new URLSearchParams({
          q: search,
          page: String(page),
          size: '10',
        })

        if (category) {
          params.set('category', category)
        }

        const response = await fetch(
            `/api/products/search?${params.toString()}`,
            { signal: controller.signal },
        )

        if (!response.ok) {
          throw new Error('Unable to fetch products. Please try again.')
        }

        const result = await response.json()
        setData(result)
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message)
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 300)

    return () => {
      clearTimeout(timer)
      controller.abort()
    }
  }, [search, category, page])

  const handleSearchChange = (event) => {
    setSearch(event.target.value)
    setPage(0)
  }

  const handleCategoryChange = (event) => {
    setCategory(event.target.value)
    setPage(0)
  }

  const formatPrice = (priceCents) =>
      new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
      }).format(priceCents / 100)

  return (
      <div className="container py-5">
        <header className="mb-4">
          <h1 className="fw-bold">Product Search</h1>
          <p className="text-muted">
            Search and explore our product catalog.
          </p>
        </header>

        <div className="row g-3 mb-4">
          <div className="col-md-8">
            <label htmlFor="search" className="form-label fw-semibold">
              Search products
            </label>
            <input
                id="search"
                type="search"
                className="form-control"
                placeholder="Search by product name..."
                value={search}
                onChange={handleSearchChange}
                maxLength={80}
            />
          </div>

          <div className="col-md-4">
            <label htmlFor="category" className="form-label fw-semibold">
              Category
            </label>
            <select
                id="category"
                className="form-select"
                value={category}
                onChange={handleCategoryChange}
            >
              <option value="">All categories</option>
              <option value="TOOLS">Tools</option>
              <option value="OFFICE">Office</option>
              <option value="ELECTRONICS">Electronics</option>
            </select>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mb-3">
        <span className="text-muted">
          {data.total} products found
        </span>
          <span className="small text-muted">
          {data.totalPages > 0
              ? `Page ${page + 1} of ${data.totalPages}`
              : 'No pages'}
        </span>
        </div>

        {loading && (
            <div className="text-center py-4" role="status">
              Loading products...
            </div>
        )}

        {error && (
            <div className="alert alert-danger" role="alert">
              {error}
            </div>
        )}

        {!loading && !error && data.items.length === 0 && (
            <div className="alert alert-light border text-center py-4">
              No products found. Try a different search.
            </div>
        )}

        {!loading && !error && data.items.length > 0 && (
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-light">
                <tr>
                  <th scope="col">Product name</th>
                  <th scope="col">Category</th>
                  <th scope="col" className="text-end">Price</th>
                </tr>
                </thead>
                <tbody>
                {data.items.map((product) => (
                    <tr key={product.id}>
                      <td className="fw-medium">{product.name}</td>
                      <td>
                    <span className="badge text-bg-light">
                      {product.category}
                    </span>
                      </td>
                      <td className="text-end">
                        {formatPrice(product.priceCents)}
                      </td>
                    </tr>
                ))}
                </tbody>
              </table>
            </div>
        )}

        <div className="d-flex justify-content-between mt-4">
          <button
              className="btn btn-outline-primary"
              disabled={page === 0 || loading}
              onClick={() => setPage((current) => current - 1)}
          >
            Previous
          </button>

          <button
              className="btn btn-primary"
              disabled={page +1 >= data.totalPages || loading}
              onClick={() => setPage((current) => current + 1)}
          >
            Next
          </button>
        </div>
      </div>
  )
}

export default App
