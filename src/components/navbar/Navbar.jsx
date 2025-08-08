import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import Home from './components/pages/Home'
import Profile from './components/pages/Profile'

function App() {
  return (
    <Router>
      {/* Navbar */}
      <nav style={{ padding: '10px', background: '#222' }}>
        <Link to="/home" style={{ color: '#fff', marginRight: '10px' }}>Home</Link>
        <Link to="/profile" style={{ color: '#fff' }}>Profile</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/home" element={<Home />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </Router>
  )
}

export default App
