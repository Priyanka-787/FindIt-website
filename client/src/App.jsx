
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Items from './pages/Items'
import ReportItem from './pages/ReportItem'
import MyReports from './pages/MyReports'
import ItemDetails from './pages/ItemDetails'
import ProtectedRoute from './components/ProtectedRoute'
import Navbar from './components/Navbar'
import './App.css'

function Home() {
  return (
    <div className="app home-page">

      <section className="home-hero">
        <div className="hero-glow hero-glow-one"></div>
        <div className="hero-glow hero-glow-two"></div>

        <div className="home-hero-content">
          <div className="hero-label">
            <span className="hero-label-dot"></span>
            THE SMARTER WAY TO RECONNECT
          </div>

          <h1>
            Lost something?
            <br />
            <span>Let's find it together.</span>
          </h1>

          <p>
            A simple, smarter way to report lost belongings,
            discover found items, and bring people back
            together with what matters.
          </p>

          <div className="home-hero-actions">
            <Link to="/report" className="home-primary-btn">
              Report an Item <span>→</span>
            </Link>

            <Link to="/items" className="home-secondary-btn">
              Explore Items
            </Link>
          </div>

          <div className="hero-note">
            <span className="hero-note-check">✓</span>
            Simple. Secure. Community-powered.
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>

          <div className="visual-main-card">
            <div className="visual-card-top">
              <div>
                <span className="visual-small-label">FINDIT COMMUNITY</span>
                <h3>Lost & Found</h3>
              </div>
              <span className="visual-live">
                <span></span> ACTIVE
              </span>
            </div>

            <div className="visual-item-icon">⌕</div>

            <h2>Every item has a way home.</h2>
            <p>
              Report it, discover it, reconnect.
            </p>

            <div className="visual-card-bottom">
              <div className="visual-avatar-stack">
                <span>P</span>
                <span>A</span>
                <span>R</span>
              </div>
              <span>Powered by community</span>
            </div>
          </div>

          <div className="floating-card floating-card-top">
            <span className="floating-icon found-icon">✓</span>
            <div>
              <strong>Found something?</strong>
              <small>Help it find its owner</small>
            </div>
          </div>

          <div className="floating-card floating-card-bottom">
            <span className="floating-icon lost-icon">⌕</span>
            <div>
              <strong>Lost an item?</strong>
              <small>Your search starts here</small>
            </div>
          </div>
        </div>
      </section>

      <section className="home-stats">
        <div className="home-stat">
          <h2>01</h2>
          <p>Report an item</p>
        </div>
        <div className="home-stat">
          <h2>02</h2>
          <p>Discover listings</p>
        </div>
        <div className="home-stat">
          <h2>03</h2>
          <p>Reconnect</p>
        </div>
      </section>

      <section className="home-how">
        <div className="home-section-heading">
          <span className="home-eyebrow">HOW IT WORKS</span>
          <h2>Small steps. <span>Big relief.</span></h2>
          <p>
            Getting your belongings back shouldn't be complicated.
            FindIt makes the process simple.
          </p>
        </div>

        <div className="home-steps">
          <div className="home-step-card">
            <div className="step-number">01</div>
            <div className="step-icon step-blue">↗</div>
            <h3>Report</h3>
            <p>
              Share the details of your lost or found item.
              Add a photo to help others identify it.
            </p>
            <Link to="/report">Create a report →</Link>
          </div>

          <div className="home-step-card">
            <div className="step-number">02</div>
            <div className="step-icon step-purple">⌕</div>
            <h3>Discover</h3>
            <p>
              Browse listings and search by item name,
              category, or type.
            </p>
            <Link to="/items">Explore listings →</Link>
          </div>

          <div className="home-step-card">
            <div className="step-number">03</div>
            <div className="step-icon step-green">✓</div>
            <h3>Reconnect</h3>
            <p>
              View item details and contact the reporter
              to help belongings return home.
            </p>
            <Link to="/items">Find an item →</Link>
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div>
          <span className="home-eyebrow">YOUR SEARCH STARTS HERE</span>
          <h2>Ready to find what you've lost?</h2>
          <p>
            Join the FindIt community and take the first
            step towards reconnecting.
          </p>
        </div>

        <div className="home-cta-actions">
          <Link to="/items" className="home-cta-light">
            Browse Items →
          </Link>
          <Link to="/register" className="home-cta-outline">
            Join FindIt
          </Link>
        </div>
      </section>

      <footer className="home-footer">
        <div className="footer-brand">Find<span>It.</span></div>
        <p>Helping lost belongings find their way home.</p>
        <span>© 2026 FindIt. Built with care.</span>
      </footer>

    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/items" element={<Items />} />

        <Route
          path="/report"
          element={
            <ProtectedRoute>
              <ReportItem />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-reports"
          element={
            <ProtectedRoute>
              <MyReports />
            </ProtectedRoute>
          }
        />

        <Route path="/items/:id" element={<ItemDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
