import React from 'react'
import img from '../Assets/logo.png'
import '../Pages.css'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
        <nav class="navbar bg-body-tertiary">
        <div class="container-fluid">
           <a class="navbar-brand" href="#" style={{fontSize:'50px', fontWeight:'bolder'}}>
           <img src={img} alt="Logo" width="100" height="90" class="d-inline-block align-text-top"/>
            StudyBuddy
           </a>
           <div class="d-flex" id="nav-link">
             <Link to="/login" class="btn btn-primary">Login</Link>
             <Link to="/register" class="btn btn-primary">Register</Link>
          </div>
        </div>
        </nav>
    </div>
  )
}

export default NavBar