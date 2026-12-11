
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CLOUD_NAME = 'qokwkheg'
const UPLOAD_PRESET = 'findit_upload'
const API_URL = 'https://findit-website-1.onrender.com/api'

function ReportItem() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    type: 'Lost',
    location: '',
    date: ''
  })

  const [selectedImage, setSelectedImage] = useState(null)
  const [preview, setPreview] = useState('')
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview)
      }
    }
  }, [preview])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
    setMessage('')
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0]

    if (!file) return

    const allowedTypes = [
      'image/jpeg',
      'image/png',
      'image/webp'
    ]

    if (!allowedTypes.includes(file.type)) {
      setMessage('Please select JPG, PNG or WEBP image.')
      e.target.value = ''
      return
    }

    if (file.size > 5 * 1024 * 1024) {
      setMessage('Image size must be less than 5 MB.')
      e.target.value = ''
      return
    }

    setSelectedImage(file)
    setPreview(URL.createObjectURL(file))
    setMessage('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('')

    const title = formData.title.trim()
    const description = formData.description.trim()
    const category = formData.category.trim()
    const location = formData.location.trim()

    if (title.length < 3) {
      setMessage('Title must contain at least 3 characters.')
      return
    }

    if (description.length < 10) {
      setMessage('Description must contain at least 10 characters.')
      return
    }

    if (!category) {
      setMessage('Please enter an item category.')
      return
    }

    if (!location) {
      setMessage('Please enter the item location.')
      return
    }

    if (!formData.date) {
      setMessage('Please select the date.')
      return
    }

    if (new Date(formData.date + 'T00:00:00') > new Date()) {
      setMessage('Date cannot be in the future.')
      return
    }

    const token = localStorage.getItem('token')

    if (!token) {
      setMessage('Please login before reporting an item.')
      return
    }

    try {
      setLoading(true)

      let imageUrl = ''

      if (selectedImage) {
        setMessage('Uploading image...')

        const uploadData = new FormData()
        uploadData.append('file', selectedImage)
        uploadData.append('upload_preset', UPLOAD_PRESET)

        const uploadResponse = await fetch(
          `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
          {
            method: 'POST',
            body: uploadData
          }
        )

        const uploadResult = await uploadResponse.json()

        if (!uploadResponse.ok) {
          throw new Error(
            uploadResult.error?.message || 'Image upload failed'
          )
        }

        imageUrl = uploadResult.secure_url
      }

      setMessage('Saving item details...')

      const cleanedData = {
        ...formData,
        title,
        description,
        category,
        location,
        image: imageUrl
      }

      const response = await fetch(`${API_URL}/items`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(cleanedData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to report item')
      }

      setMessage('Item reported successfully!')

      setTimeout(() => navigate('/items'), 1000)

    } catch (error) {
      setMessage(error.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="premium-report-page">

      <div className="report-hero">
        <div className="report-hero-content">
          <span className="report-hero-label">
            FINDIT COMMUNITY
          </span>

          <h1>
            Help an item
            <span> find its way home.</span>
          </h1>

          <p>
            Share the details with our community.
            Together, we can reconnect people with their belongings.
          </p>

          <div className="report-hero-points">
            <span>✦ Simple reporting</span>
            <span>✦ Secure community</span>
            <span>✦ Easy connections</span>
          </div>
        </div>

        <div className="report-hero-visual">
          <div className="report-visual-circle">
            <span>⌕</span>
            <strong>FindIt</strong>
            <small>Every item matters</small>
          </div>
        </div>
      </div>

      <div className="report-form-section">

        <div className="report-section-heading">
          <span>CREATE A REPORT</span>
          <h2>Item Information</h2>
          <p>Fill in the details below to create your lost or found report.</p>
        </div>

        <form className="premium-report-form" onSubmit={handleSubmit}>

          <div className="report-form-top">
            <div>
              <span className="form-step-number">01</span>
              <h3>Basic Details</h3>
              <p>Tell us about the item.</p>
            </div>

            <span className="required-note">* Required fields</span>
          </div>

          <div className="report-field-grid">

            <div className="premium-form-field full-width">
              <label htmlFor="item-title">Item Title <span>*</span></label>
              <input
                id="item-title"
                name="title"
                placeholder="e.g. Black Laptop Bag"
                value={formData.title}
                onChange={handleChange}
                minLength="3"
                required
              />
            </div>

            <div className="premium-form-field full-width">
              <label htmlFor="item-description">Description <span>*</span></label>
              <textarea
                id="item-description"
                name="description"
                placeholder="Describe the item, its colour, brand, features or other identifying details..."
                value={formData.description}
                onChange={handleChange}
                minLength="10"
                required
              />
              <small>Provide at least 10 characters to help identify the item.</small>
            </div>

            <div className="premium-form-field">
              <label htmlFor="item-category">Category <span>*</span></label>
              <input
                id="item-category"
                name="category"
                placeholder="e.g. Bags, Electronics"
                value={formData.category}
                onChange={handleChange}
                required
              />
            </div>

            <div className="premium-form-field">
              <label htmlFor="item-location">Location <span>*</span></label>
              <input
                id="item-location"
                name="location"
                placeholder="Where was it lost or found?"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <div className="report-divider"></div>

          <div className="report-form-top">
            <div>
              <span className="form-step-number">02</span>
              <h3>Report Type</h3>
              <p>Choose the type of report you want to create.</p>
            </div>
          </div>

          <div className="report-type-options">

            <button
              type="button"
              className={`report-type-card lost-option ${formData.type === 'Lost' ? 'selected' : ''}`}
              onClick={() => {
                setFormData({ ...formData, type: 'Lost' })
                setMessage('')
              }}
            >
              <span className="report-type-icon">!</span>
              <span>
                <strong>Lost Item</strong>
                <small>I lost something</small>
              </span>
              <span className="report-type-check">
                {formData.type === 'Lost' ? '✓' : ''}
              </span>
            </button>

            <button
              type="button"
              className={`report-type-card found-option ${formData.type === 'Found' ? 'selected' : ''}`}
              onClick={() => {
                setFormData({ ...formData, type: 'Found' })
                setMessage('')
              }}
            >
              <span className="report-type-icon">✓</span>
              <span>
                <strong>Found Item</strong>
                <small>I found something</small>
              </span>
              <span className="report-type-check">
                {formData.type === 'Found' ? '✓' : ''}
              </span>
            </button>

          </div>

          <div className="report-divider"></div>

          <div className="report-form-top">
            <div>
              <span className="form-step-number">03</span>
              <h3>Date & Photo</h3>
              <p>Add the date and a photo to help others identify the item.</p>
            </div>
          </div>

          <div className="premium-form-field report-date-field">
            <label htmlFor="item-date">Date of Lost / Found <span>*</span></label>
            <input
              id="item-date"
              type="date"
              name="date"
              max={new Date().toLocaleDateString('en-CA')}
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          <div className="premium-form-field report-upload-field">
            <label>Upload Item Photo <span className="optional-label">OPTIONAL</span></label>

            <div className="premium-upload-box">
              <div className="upload-icon">↑</div>
              <h4>Choose an item photo</h4>
              <p>JPG, PNG or WEBP · Maximum 5 MB</p>

              <input
                id="item-photo"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                disabled={loading}
              />

              <label htmlFor="item-photo" className="upload-select-btn">
                Browse Files
              </label>
            </div>
          </div>

          {preview && (
            <div className="premium-image-preview">
              <div className="preview-heading">
                <div>
                  <strong>Image Preview</strong>
                  <small>{selectedImage?.name}</small>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setSelectedImage(null)
                    setPreview('')
                    const input = document.getElementById('item-photo')
                    if (input) input.value = ''
                  }}
                  disabled={loading}
                >
                  Remove Photo ×
                </button>
              </div>

              <img src={preview} alt="Selected item preview" />
            </div>
          )}

          {message && (
            <div className={`premium-report-message ${message.includes('successfully') ? 'success' : message.includes('Uploading') || message.includes('Saving') ? 'processing' : 'error'}`}>
              {message.includes('successfully') ? '✓' : message.includes('Uploading') || message.includes('Saving') ? '↻' : '!'}
              <span>{message}</span>
            </div>
          )}

          <div className="report-submit-area">
            <p>Your report will be visible in the FindIt community.</p>

            <button
              type="submit"
              className="premium-submit-btn"
              disabled={loading}
            >
              {loading ? 'Please wait...' : 'Submit Report'}
              {!loading && <span>→</span>}
            </button>
          </div>

        </form>
      </div>
    </div>
  )
}

export default ReportItem
