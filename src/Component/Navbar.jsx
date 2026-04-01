import React from 'react'
import {Link} from 'react-scroll'
import { FaCartShopping } from "react-icons/fa6";
import logo from '../assets/Logo.svg'


const Navbar = () => {
  return (
    <nav >
      <div className='nav-logo-container'><img src={logo} alt="logo" /></div>
      <div className='nav-link-container'>
        <Link>Home</Link>
        <Link>About</Link>
        <Link>Testimonial</Link>
        <Link>Contact</Link>
        <Link><FaCartShopping className='cart' /></Link>
        <button className='primary-button'>Booking Now</button>
      </div>
    </nav>
  )
}

export default Navbar
