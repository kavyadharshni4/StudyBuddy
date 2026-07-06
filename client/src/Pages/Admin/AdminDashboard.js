import React from 'react';
import AdminSideBar from '../../Components/AdminSideBar';
import { useEffect,useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import guide from '../../Assets/guidelines.png'

const AdminDashboard = () => {
  const username = sessionStorage.getItem("user_name");
  const [totalCoursesCount,setTotalCoursesCount]=useState(0);
  const[totalUsersCount,setTotalUsersCount]=useState(0);
  const[totalCourses,setTotalCourses]=useState([]);

  useEffect(()=>{
    fetchedData()
  },[])


  const fetchedData=async()=>{
    const totCourses=await axios.get(`http://localhost:8080/course/allcourses`)
    setTotalCoursesCount(totCourses.data.length)
    setTotalCourses(totCourses.data.slice(0,2))

    const totUsers=await axios.get(`http://localhost:8080/user/allusers/user`)
    setTotalUsersCount(totUsers.data.length)
  }
  return (
    <div >
      <AdminSideBar/>
      <div>
         <h1 style={{color:'rgb(255, 3, 3)',marginTop:'-10px',fontWeight:"revert",marginBottom:'30px'}}>Hi {username}, Welcome Back!!</h1>
         <div class="dashboard-admin-parent">
          <div class="dashboard-admin-child">
            <div class="dashboard-total">
              <h5 style={{color:'rgb(43, 43, 121)'}}>Total Courses</h5>
              <h2 style={{color:'rgb(43, 43, 121)',fontWeight:"revert",fontSize:"50px"}}>{totalCoursesCount} </h2>
            </div>
            <div class="dashboard-total">
              <h5 style={{color:'rgb(43, 43, 121)'}}>Total Users</h5>
              <h2 style={{color:'rgb(43, 43, 121)',fontWeight:"revert",fontSize:"50px"}}>{totalUsersCount} </h2>
            </div>
            <div class="dashboard-admin-courses" style={{width:'750px'}}>
              <h5 style={{color:'rgb(43, 43, 121)',marginBottom:'20px'}}>All Courses</h5>
              <div style={{display:'flex',flexDirection:'row',gap:'10px',justifyContent:'space-around'}}>
              {totalCourses.map((item)=>{
                return(
                  <div key={item.id} style={{border:'1px solid rgb(43, 43, 121)',marginBottom:'10px',padding:'5px',borderRadius:'10px',backgroundColor:'white',width:'300px'}}>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>{item.title}</b></p>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>Description: </b>{item.description}</p>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>Duration: </b>{item.duration}</p>
                  </div>
                )
              })}
              </div>
              <div style={{display:'flex',flexDirection:'row',gap:'10px',marginTop:'5px',justifyContent:'center',width:"750px"}}>
                <Link to="/admin/viewcourses" style={{textDecoration:'none',color:'white',backgroundColor:'rgb(43, 43, 121)',padding:'5px',borderRadius:'5px'}}>View All Courses</Link>
                <Link to="/admin/createcourse" style={{textDecoration:'none',color:'white',backgroundColor:'rgb(43, 43, 121)',padding:'5px',borderRadius:'5px',marginLeft:'10px'}}>Add New Course</Link>
              </div>
            </div>
          </div>
           <div class="dashboard-quotes">
                    <img src={guide} alt="Guide" height="200" width="300" style={{borderRadius:'10px',marginTop:'23px'}}/>
                    <p style={{color:'rgb(43, 43, 121)',textAlign:'center',fontSize:'18px',marginTop:'30px',padding:'10px'}}><b>🔒 User Data Privacy Control:</b> In compliance with platform security standards, student contact profiles and credentials are decoupled from the instructor view and isolated at the database layer.</p>
          
           </div>
       </div>
     </div>
    </div>
  );
};

export default AdminDashboard;
