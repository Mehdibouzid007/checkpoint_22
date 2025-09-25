import React from 'react'
import { Link, NavLink } from 'react-router-dom'

function BareNav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <Link className="navbar-brand" to="/">Movie App</Link>
        <div className="navbar-nav ms-auto">
          <NavLink end className="nav-link" to="/">Home</NavLink>
          <NavLink className="nav-link" to="/movies">Movies</NavLink>
          <NavLink className="nav-link" to="/add">Add</NavLink>
        </div>
      </div>
    </nav>
  )
}

export default BareNav