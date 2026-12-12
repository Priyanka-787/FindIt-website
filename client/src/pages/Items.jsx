
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getAllItemsAPI } from '../services/api'

function Items() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [search, setSearch] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [type, setType] = useState('')
  const [category, setCategory] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search)
    }, 400)

    return () => clearTimeout(timer)
  }, [search])

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true)
        setError('')

        const data = await getAllItemsAPI({
          type,
          search: debouncedSearch,
          category,
          page
        })

        setItems(data.items || [])
        setTotalPages(data.totalPages || 1)
      } catch (err) {
        setError(err.message || 'Failed to load items')
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [type, debouncedSearch, category, page, retryCount])

  const clearFilters = () => {
    setSearch('')
    setDebouncedSearch('')
    setType('')
    setCategory('')
    setPage(1)
  }

  const changeType = (selectedType) => {
    setType(selectedType)
    setPage(1)
  }

  return (
    <div className="premium-items-page">

      <section className="items-hero">
        <div className="items-hero-content">
          <span className="items-eyebrow">
            FINDIT COMMUNITY
          </span>

          <h1>
            Discover. Connect.
            <span> Reunite.</span>
          </h1>

          <p>
            Every lost item has a story. Explore reported belongings
            and help bring them back to their owners.
          </p>

          <div className="items-hero-tags">
            <span>✦ Community powered</span>
            <span>✦ Easy discovery</span>
            <span>✦ Meaningful connections</span>
          </div>
        </div>

        <div className="items-hero-art">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>

          <div className="art-center">
            <span>⌕</span>
            <strong>FindIt</strong>
            <small>One search can reunite.</small>
          </div>

          <div className="art-bubble bubble-one">LOST?</div>
          <div className="art-bubble bubble-two">FOUND!</div>
        </div>
      </section>

      <section className="items-main">

        <div className="items-heading">
          <div>
            <span className="section-kicker">EXPLORE THE COMMUNITY</span>
            <h2>Browse Items</h2>
            <p>Find what you're looking for or help someone find theirs.</p>
          </div>

          <Link to="/report" className="items-report-btn">
            + Report an Item
          </Link>
        </div>

        <div className="items-filter-panel">

          <div className="items-search-row">
            <div className="premium-search">
              <span>⌕</span>
              <input
                type="text"
                placeholder="Search for items..."
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value)
                  setPage(1)
                }}
              />
            </div>

            <div className="premium-category">
              <span>Category</span>
              <input
                type="text"
                placeholder="e.g. Bags, Electronics"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value)
                  setPage(1)
                }}
              />
            </div>
          </div>

          <div className="items-filter-bottom">
            <div className="filter-buttons">
              <button
                className={type === '' ? 'active' : ''}
                onClick={() => changeType('')}
              >
                All Items
              </button>

              <button
                className={type === 'Lost' ? 'active lost-filter' : ''}
                onClick={() => changeType('Lost')}
              >
                Lost
              </button>

              <button
                className={type === 'Found' ? 'active found-filter' : ''}
                onClick={() => changeType('Found')}
              >
                Found
              </button>
            </div>

            <button className="clear-filter-btn" onClick={clearFilters}>
              Clear filters ↺
            </button>
          </div>
        </div>

        <div className="items-results-heading">
          <h3>{type ? `${type} Items` : 'Recently Reported Items'}</h3>
          <span>Explore community reports</span>
        </div>

        {loading && (
          <div className="items-message">
            <div className="items-loader"></div>
            <p>Finding items for you...</p>
          </div>
        )}

        {error && (
          <div className="items-error">
            <h3>Something went wrong</h3>
            <p>{error}</p>
            <button onClick={() => setRetryCount((previous) => previous + 1)}>
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && (
          items.length === 0 ? (
            <div className="items-empty">
              <div className="empty-icon">⌕</div>
              <h3>No items found</h3>
              <p>Try changing your search or clearing the filters.</p>
              <button onClick={clearFilters}>Clear all filters</button>
            </div>
          ) : (
            <div className="premium-items-grid">
              {items.map((item) => (
                <article className="premium-item-card" key={item._id}>

                  <div className="premium-item-image-wrap">
                    {item.image ? (
                      <img
                        className="premium-item-image"
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                      />
                    ) : (
                      <div className="premium-no-image">
                        <span>⌕</span>
                        <p>No photo uploaded</p>
                      </div>
                    )}

                    <span className={`premium-item-badge ${(item.type || 'Lost').toLowerCase()}`}>
                      {item.type}
                    </span>
                  </div>

                  <div className="premium-item-content">

                    <div className="premium-item-category">
                      {item.category}
                    </div>

                    <h3>{item.title}</h3>

                    <p className="premium-item-description">
                      {item.description}
                    </p>

                    <div className="premium-item-info">
                      <div>
                        <span>LOCATION</span>
                        <strong>⌖ {item.location}</strong>
                      </div>

                      <div>
                        <span>STATUS</span>
                        <strong className="item-status">
                          {item.status || 'Available'}
                        </strong>
                      </div>
                    </div>

                    <div className="premium-item-reporter">
                      <div className="reporter-avatar">
                        {(item.reportedBy?.name || 'U').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <small>Reported by</small>
                        <strong>{item.reportedBy?.name || 'User'}</strong>
                      </div>
                    </div>

                    <Link
                      to={`/items/${item._id}`}
                      className="premium-details-btn"
                    >
                      View Details <span>→</span>
                    </Link>

                  </div>
                </article>
              ))}
            </div>
          )
        )}

        {!loading && !error && totalPages > 1 && (
          <div className="premium-pagination">
            <button
              onClick={() => setPage((previous) => previous - 1)}
              disabled={page === 1}
            >
              ← Previous
            </button>

            <span>
              Page <strong>{page}</strong> of {totalPages}
            </span>

            <button
              onClick={() => setPage((previous) => previous + 1)}
              disabled={page === totalPages}
            >
              Next →
            </button>
          </div>
        )}

      </section>
    </div>
  )
}

export default Items
