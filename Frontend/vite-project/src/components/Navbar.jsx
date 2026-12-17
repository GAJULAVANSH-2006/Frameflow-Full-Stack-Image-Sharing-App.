import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <NavLink to="/posts" className="navbar-brand">
          <span className="brand-dot" aria-hidden="true" />
          <span>SnapFeed</span>
        </NavLink>

        <nav className="navbar-links" aria-label="Main navigation">
          <NavLink
            to="/posts"
            className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
          >
            Feed
          </NavLink>
          <NavLink
            to="/"
            end
            className={({ isActive }) => `nav-link nav-link-primary${isActive ? ' active' : ''}`}
          >
            + Create Post
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
