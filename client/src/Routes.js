import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Landing from './Pages/Landing'
import Login from './Pages/Login'
import Register from './Pages/Register'
import AllCourses from './Pages/User/AllCourses'
import MyCourses from './Pages/User/MyCourses'
import Profile from './Pages/User/Profile'
import UserDashboard from './Pages/User/UserDashboard'
import AdminDashboard from './Pages/Admin/AdminDashboard'
import CreateCourse from './Pages/Admin/CreateCourse'
import ViewCourses from './Pages/Admin/ViewCourses'

const AppRoutes = () => {
  return (
    <div>
        <Routes>
            <Route path='/' element={<Landing />} />
            <Route path='/login' element={<Login />} />
            <Route path='/register' element={<Register />} /> 
            <Route path='/user/allcourses' element={<AllCourses />} />
            <Route path='/user/mycourses' element={<MyCourses />} />
            <Route path='/profile' element={<Profile />}/>
            <Route path='/user/dashboard' element={<UserDashboard/>} />
            <Route path='/admin/dashboard' element={<AdminDashboard/>} />
            <Route path='/admin/createcourse' element={<CreateCourse/>} />
            <Route path='/admin/viewcourses' element={<ViewCourses/>} />
        </Routes>
    </div>
  )
}

export default AppRoutes