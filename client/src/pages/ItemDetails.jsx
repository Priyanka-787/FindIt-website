
import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'

function ItemDetails() {
  const { id } = useParams()

  const [item, setItem] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchItemDetails = async () => {
      try {
        const response = await fetch(
          `http://localhost:5000/api/items/${id}`
        )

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

  if (loading) return <h2>Loading item details...</h2>

  if (error) return <p>{error}</p>

  if (!item) return <p>Item not found.</p>

  const reporterEmail = item.reportedBy?.email

  return (
    <div className="items-container">
      <div className="item-card">

        {item.image ? (
          <img
            className="item-image"
            src={item.image}
            alt={item.title}
          />
        ) : (
          <div className="no-image">
            No photo uploaded
          </div>
        )}

        <h1>{item.title}</h1>

        <p>{item.description}</p>
        <p>Category: {item.category}</p>
        <p>Type: {item.type}</p>
        <p>Location: {item.location}</p>
        <p>Date: {new Date(item.date).toLocaleDateString()}</p>
        <p>Status: {item.status}</p>

        <hr />

        <h3>Reporter Information</h3>

        <p>Name: {item.reportedBy?.name || 'Not available'}</p>
        <p>Email: {reporterEmail || 'Email not available'}</p>

        {reporterEmail ? (
          <a
            href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(reporterEmail)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <button type="button">Contact Reporter</button>
          </a>
        ) : (
          <p>Reporter email is not available.</p>
        )}

        <br />
        <br />

        <Link to="/items">Back to All Items</Link>

      </div>
    </div>
  )
}

export default ItemDetails
