
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function MyReports() {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)
  const [deletingId, setDeletingId] = useState(null)

  const fetchMyReports = async () => {
    try {
      setLoading(true)
      setError('')

      const token = localStorage.getItem('token')

      if (!token) {
        setError('Please login to view your reports.')
        return
      }

      const response = await fetch(
        'http://localhost:5000/api/items/my',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch reports')
      }

      setItems(data.items)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMyReports()
  }, [])

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this report?'
    )

    if (!confirmDelete) return

    try {
      setDeletingId(id)
      const token = localStorage.getItem('token')

      const response = await fetch(
        `http://localhost:5000/api/items/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      setItems((previousItems) =>
        previousItems.filter((item) => item._id !== id)
      )

      alert('Report deleted successfully!')
    } catch (err) {
      alert(err.message)
    } finally {
      setDeletingId(null)
    }
  }

  const handleStatusChange = async (id, status) => {
    try {
      setUpdatingId(id)
      const token = localStorage.getItem('token')

      const response = await fetch(
        `http://localhost:5000/api/items/${id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({ status })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Status update failed')
      }

      setItems((previousItems) =>
        previousItems.map((item) =>
          item._id === id
            ? { ...item, status: data.item.status }
            : item
        )
      )

      alert('Item status updated successfully!')
    } catch (err) {
      alert(err.message)
    } finally {
      setUpdatingId(null)
    }
  }

  const getStatusClass = (status) => {
    return status.toLowerCase()
  }

  return (
    <div className="premium-myreports-page">

      <section className="myreports-hero">
        <div>
          <span className="myreports-eyebrow">YOUR FINDIT DASHBOARD</span>

          <h1>
            Your Reports.
            <span> Your Impact.</span>
          </h1>

          <p>
            Manage the items you've reported, track their status,
            and help belongings find their way home.
          </p>

          <Link to="/report" className="myreports-create-btn">
            + Create New Report
          </Link>
        </div>

        <div className="myreports-hero-art">
          <div className="myreports-art-circle">
            <span>✓</span>
            <strong>My FindIt</strong>
            <small>Your reports, all in one place</small>
          </div>
        </div>
      </section>

      <section className="myreports-main">

        <div className="myreports-heading">
          <div>
            <span className="myreports-section-label">PERSONAL DASHBOARD</span>
            <h2>My Reports</h2>
            <p>View and manage all the items you've reported.</p>
          </div>

          {!loading && !error && (
            <div className="myreports-count">
              <strong>{items.length}</strong>
              <span>{items.length === 1 ? 'Total Report' : 'Total Reports'}</span>
            </div>
          )}
        </div>

        {loading && (
          <div className="myreports-message">
            <div className="myreports-loader"></div>
            <h3>Loading your reports...</h3>
            <p>Please wait while we fetch your items.</p>
          </div>
        )}

        {error && (
          <div className="myreports-message myreports-error">
            <div className="myreports-message-icon">!</div>
            <h3>Unable to load reports</h3>
            <p>{error}</p>
            <button onClick={fetchMyReports}>Try Again</button>
          </div>
        )}

        {!loading && !error && (
          items.length === 0 ? (
            <div className="myreports-empty">
              <div className="myreports-empty-icon">⌕</div>
              <h3>No reports yet</h3>
              <p>
                You haven't reported any lost or found items.
                Create your first report to get started.
              </p>
              <Link to="/report">Report Your First Item →</Link>
            </div>
          ) : (
            <div className="myreports-grid">
              {items.map((item) => (
                <article className="myreport-card" key={item._id}>

                  <div className="myreport-image-wrap">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.title}
                        className="myreport-image"
                        loading="lazy"
                      />
                    ) : (
                      <div className="myreport-no-image">
                        <span>⌕</span>
                        <p>No photo uploaded</p>
                      </div>
                    )}

                    <span className={`myreport-type-badge ${item.type.toLowerCase()}`}>
                      {item.type}
                    </span>
                  </div>

                  <div className="myreport-content">

                    <div className="myreport-category">
                      {item.category}
                    </div>

                    <h3>{item.title}</h3>

                    <p className="myreport-description">
                      {item.description}
                    </p>

                    <div className="myreport-details">
                      <div>
                        <span>LOCATION</span>
                        <strong>⌖ {item.location}</strong>
                      </div>

                      <div>
                        <span>CURRENT STATUS</span>
                        <strong className={`myreport-status ${getStatusClass(item.status)}`}>
                          {item.status}
                        </strong>
                      </div>
                    </div>

                    <div className="myreport-status-control">
                      <label htmlFor={`status-${item._id}`}>
                        Update Item Status
                      </label>

                      <select
                        id={`status-${item._id}`}
                        value={item.status}
                        disabled={updatingId === item._id || deletingId === item._id}
                        onChange={(e) =>
                          handleStatusChange(item._id, e.target.value)
                        }
                      >
                        <option value="Available">Available</option>
                        <option value="Claimed">Claimed</option>
                        <option value="Returned">Returned</option>
                      </select>

                      {updatingId === item._id && (
                        <small>Updating status...</small>
                      )}
                    </div>

                    <div className="myreport-actions">
                      <Link
                        to={`/items/${item._id}`}
                        className="myreport-view-btn"
                      >
                        View Details →
                      </Link>

                      <button
                        className="myreport-delete-btn"
                        onClick={() => handleDelete(item._id)}
                        disabled={deletingId === item._id || updatingId === item._id}
                      >
                        {deletingId === item._id ? 'Deleting...' : 'Delete'}
                      </button>
                    </div>

                  </div>
                </article>
              ))}
            </div>
          )
        )}

      </section>
    </div>
  )
}

export default MyReports
