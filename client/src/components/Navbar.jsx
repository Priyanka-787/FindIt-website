
import { Link, useNavigate, useLocation } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()
  const location = useLocation()
  const token = localStorage.getItem('token')

  let user = null

  try {
    user = JSON.parse(localStorage.getItem('user') || 'null')
  } catch {
    user = null
  }

  const handleLogout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    navigate('/login')
    window.location.reload()
  }

  const isActive = (path) => location.pathname === path

  return (
    <nav className="premium-navbar">

      <Link to="/" className="premium-navbar-brand">
        <div className="brand-icon">F</div>
        <div className="brand-text">
          <strong>FindIt<span>.</span></strong>
          <small>LOST & FOUND PORTAL</small>
        </div>
      </Link>

      <div className="premium-navbar-links">

        <Link
          to="/items"
          className={`premium-nav-link ${isActive('/items') ? 'nav-active' : ''}`}
        >
          Explore Items
        </Link>

        {token ? (
          <>
            <Link
              to="/my-reports"
              className={`premium-nav-link ${isActive('/my-reports') ? 'nav-active' : ''}`}
            >
              My Reports
            </Link>

            <Link
              to="/report"
              className={`premium-nav-link ${isActive('/report') ? 'nav-active' : ''}`}
            >
              Report Item
            </Link>

            <div className="premium-user-profile">
              <div className="premium-user-avatar">
                {(user?.name || 'U').charAt(0).toUpperCase()}
              </div>

              <div className="premium-user-info">
                <small>WELCOME BACK</small>
                <strong>{user?.name || 'User'}</strong>
              </div>
            </div>

            <button
              className="premium-logout-btn"
              onClick={handleLogout}
            >
              Logout <span>↗</span>
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className={`premium-nav-link ${isActive('/login') ? 'nav-active' : ''}`}
            >
              Login
            </Link>

            <Link to="/register" className="premium-signup-btn">
              Get Started <span>→</span>
            </Link>
          </>
        )}

      </div>
    </nav>
  )
}

export default Navbar
