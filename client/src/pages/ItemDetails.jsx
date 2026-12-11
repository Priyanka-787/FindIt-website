
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

const API_URL = 'https://findit-website-1.onrender.com/api'

function ItemDetails() {
  const { id } = useParams()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchItemDetails = async () => {
      try {
        setLoading(true)
        setError('')

        const response = await fetch(`${API_URL}/items/${id}`)
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.message || 'Failed to fetch item details')
        }

        setItem(data.item)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchItemDetails()
  }, [id])

  if (loading) {
    return (
      <div className="items-container">
        <div className="item-card">
          <h2>Loading item details...</h2>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="items-container">
        <div className="item-card">
          <h2>Unable to load item</h2>
          <p>{error}</p>
          <Link to="/items">Back to All Items</Link>
        </div>
      </div>
    )
  }

  if (!item) {
    return (
      <div className="items-container">
        <div className="item-card">
          <h2>Item not found.</h2>
          <Link to="/items">Back to All Items</Link>
        </div>
      </div>
    )
  }

  const reporterEmail = item.reportedBy?.email

  return (
    <div className="premium-item-details-page">

      <div className="item-details-top">
        <Link to="/items" className="item-back-link">
          ← Back to All Items
        </Link>

        <span className="item-details-eyebrow">
          FINDIT COMMUNITY
        </span>
      </div>

      <div className="premium-item-details-card">

        <div className="item-details-image-section">
          {item.image ? (
            <img
              className="premium-item-image"
              src={item.image}
              alt={item.title}
            />
          ) : (
            <div className="premium-no-image">
              <span>⌕</span>
              <p>No photo uploaded</p>
            </div>
          )}

          <span className={`premium-item-type ${(item.type || 'Lost').toLowerCase()}`}>
            {item.type}
          </span>
        </div>

        <div className="premium-item-info">

          <span className="item-details-category">
            {item.category}
          </span>

          <h1>{item.title}</h1>

          <p className="premium-item-description">
            {item.description}
          </p>

          <div className="premium-item-status-row">
            <span className="item-status-label">CURRENT STATUS</span>
            <strong className={`premium-item-status ${(item.status || 'Available').toLowerCase()}`}>
              {item.status || 'Available'}
            </strong>
          </div>

          <div className="premium-item-detail-list">

            <div className="premium-item-detail">
              <span>⌖</span>
              <div>
                <small>LOCATION</small>
                <strong>{item.location}</strong>
              </div>
            </div>

            <div className="premium-item-detail">
              <span>▦</span>
              <div>
                <small>DATE REPORTED</small>
                <strong>
                  {item.date
                    ? new Date(item.date).toLocaleDateString()
                    : 'Not available'}
                </strong>
              </div>
            </div>

            <div className="premium-item-detail">
              <span>⌑</span>
              <div>
                <small>REPORT TYPE</small>
                <strong>{item.type}</strong>
              </div>
            </div>

          </div>

          <div className="premium-reporter-section">
            <span className="reporter-section-label">
              CONTACT INFORMATION
            </span>

            <h3>Reporter Information</h3>

            <div className="premium-reporter-info">
              <div className="reporter-avatar">
                {(item.reportedBy?.name || 'U').charAt(0).toUpperCase()}
              </div>

              <div>
                <strong>
                  {item.reportedBy?.name || 'Not available'}
                </strong>
                <p>{reporterEmail || 'Email not available'}</p>
              </div>
            </div>

            {reporterEmail ? (
              <a
                className="premium-contact-btn"
                href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(reporterEmail)}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                Contact Reporter →
              </a>
            ) : (
              <p>Reporter email is not available.</p>
            )}
          </div>

          <Link to="/items" className="premium-back-items-btn">
            ← Explore More Items
          </Link>

        </div>
      </div>
    </div>
  )
}

export default ItemDetails
