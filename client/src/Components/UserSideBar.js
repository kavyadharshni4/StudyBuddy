import React from 'react'
import img from '../Assets/logo.png';
import { Link } from 'react-router-dom';

const UserSideBar = () => {
  return (
    <div>
          <div class="sidebar-admin">
          <button class="btn btn-outline-dark" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasWithBothOptions" aria-controls="offcanvasWithBothOptions" style={{fontSize:'20px',marginTop:'-20px',marginLeft:'-950px'}}>
            <i class="bi bi-list"></i>
          </button>
          <a class="navbar-brand" href="#" style={{fontSize:'50px', fontWeight:'bolder'}}>
          <img src={img} alt="Logo" width="100" height="90" class="d-inline-block align-text-top"/>
                StudyBuddy
          </a>
          <div class="dropdown">
            <button class="btn btn-secondary" type="button" data-bs-toggle="dropdown" aria-expanded="false" style={{marginRight:'-1300px',marginTop:'-120px',borderRadius:'50%',width:'70px',height:'70px',fontSize:'38px',backgroundColor:'rgb(205, 225, 250)',color:'rgb(43, 43, 121)',border:'rgb(43, 43, 121)'}}>
              <i class="bi bi-person-fill"></i>
            </button>
            <ul class="dropdown-menu">
             <li><Link to="/profile" style={{textDecoration:'none', color:'black',textAlignment:'center'}}>Profile</Link></li>
             <li><Link to="/" style={{textDecoration:'none', color:'red',textAlignment:'center'}}><i class="bi bi-box-arrow-left"></i> Logout</Link></li>
            </ul>
          </div>
          </div>
    
          <div class="offcanvas offcanvas-start" data-bs-scroll="true" tabindex="-1" id="offcanvasWithBothOptions" aria-labelledby="offcanvasWithBothOptionsLabel">
           <div class="offcanvas-header">
             <a class="navbar-brand" href="#" style={{fontSize:'38px', fontWeight:'bolder', marginLeft:'-5px'}}>
               <img src={img} alt="Logo" width="110" height="100" class="d-inline-block align-text-top" style={{marginLeft:'-20px',marginTop:'-20px'}}/>StudyBuddy
              </a>
            <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close" style={{marginTop:'-50px'}}></button>
           </div>
           <div class="offcanvas-body">
             <Link to="/user/dashboard"  class="links">
             <i className="bi bi-speedometer2 me-2"></i>Dashboard</Link>
             <Link to="/user/allcourses" class="links">
             <i className="bi bi-book me-2"></i>All Courses</Link>
             <Link to="/user/mycourses" class="links">
             <i className="bi bi-journal me-2"></i>My Courses</Link>
           </div>
          </div>
        </div>
  )
}

export default UserSideBar