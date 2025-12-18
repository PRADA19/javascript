import React from 'react'
import {Link} from 'react-router-dom'
import "./Navbar.css"

const Navbar = () => {
  return (
    <div>
      <nav>
        <ul className="navbar">
            <li><Link to='/'>HOME</Link></li>
            <li><Link to='/about'>ABOUT</Link></li>
            <li><Link to='/services'>SERVICES</Link></li>
            <li><Link to='/contact'>CONTACT</Link></li>
        </ul>
      </nav>
    </div>
  )
}

export default Navbar
