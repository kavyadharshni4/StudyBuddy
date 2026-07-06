import React from 'react';
import UserSideBar from '../../Components/UserSideBar';
import { useEffect,useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import quote from '../../Assets/user_quotes.png'

const UserDashboard = () => {

  const username = sessionStorage.getItem("user_name");
  const[totalCoursesCount,setTotalCoursesCount]=useState(0);
  const[totalEnrolledCoursesCount,setTotalEnrolledCoursesCount]=useState(0);
  const[totalCourses,setTotalCourses]=useState([]);
  const[totalEnrolledCourses,setTotalEnrolledCourses]=useState([]);

  useEffect(()=>{
     fetchedData()
  },[])

  const fetchedData=async()=>{
    const user_id=sessionStorage.getItem("user_id")
    const totCourses=await axios.get(`http://localhost:8080/course/allcourses/${user_id}`)
    setTotalCoursesCount(totCourses.data.length)
    setTotalCourses(totCourses.data.slice(0,2))

    const totEnrolledCourses=await axios.get(`http://localhost:8080/course/enrolledcourse/${user_id}`)
    setTotalEnrolledCoursesCount(totEnrolledCourses.data.length)
    setTotalEnrolledCourses(totEnrolledCourses.data.slice(0,2))

  }
  return (
    <div>
      <UserSideBar />
      <div>
        <h1 style={{color:'rgb(255, 3, 3)',marginTop:'-10px',fontWeight:"revert",marginBottom:'30px'}}>Hi {username}, Back and Better than ever!!</h1>
        <div class="dashboard-parent">
        <div class="dashboard-child">
          <div class="dashboard-total-courses">
              <h5 style={{color:'rgb(43, 43, 121)'}}>Total Courses Available</h5>
              <h2 style={{color:'rgb(43, 43, 121)',fontWeight:"revert",fontSize:"50px"}}>{totalCoursesCount} </h2>
          </div>
          <div class="dashboard-total-courses">
              <h5 style={{color:'rgb(43, 43, 121)'}}>Total Enrolled Courses</h5>
              <h2 style={{color:'rgb(43, 43, 121)',fontWeight:"revert",fontSize:"50px"}}>{totalEnrolledCoursesCount} </h2>
          </div>
          <div class="dashboard-courses">
              <h5 style={{color:'rgb(43, 43, 121)',marginBottom:'20px'}}>All Courses</h5>
              {totalCourses.map((item)=>{
                return(
                  <div key={item.id} style={{border:'1px solid rgb(43, 43, 121)',marginBottom:'10px',padding:'5px',borderRadius:'10px',backgroundColor:'white',width:'300px'}}>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>{item.title}</b></p>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>Description: </b>{item.description}</p>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>Duration: </b>{item.duration}</p>
                  </div>
                )
              })}
              <Link to="/user/allcourses" style={{textDecoration:'none',color:'white',backgroundColor:'rgb(43, 43, 121)',padding:'5px',borderRadius:'5px'}}>View All Courses</Link>
          </div>
          <div class="dashboard-courses">
             <h5 style={{color:'rgb(43, 43, 121)',marginBottom:'20px'}}>Enrolled Courses</h5>
              {totalEnrolledCourses.map((item)=>{
                return(
                  <div key={item.id} style={{border:'1px solid rgb(43, 43, 121)',marginBottom:'10px',padding:'5px',borderRadius:'10px',backgroundColor:'white',width:'300px'}}>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>{item.title}</b></p>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>Description: </b>{item.description}</p>
                    <p style={{color:'rgb(43, 43, 121)'}}><b>Duration: </b>{item.duration}</p>
                  </div>
                )
              })}
              <Link to="/user/mycourses" style={{textDecoration:'none',color:'white',backgroundColor:'rgb(43, 43, 121)',padding:'5px',borderRadius:'5px'}}>View Enrolled Courses</Link>
          </div>
        </div>
        <div class="dashboard-quotes">
          <img src={quote} alt="Quote" height="350" width="450" style={{borderRadius:'10px',marginTop:'23px'}}/>
          <p style={{color:'rgb(43, 43, 121)',textAlign:'center',fontSize:'18px',marginTop:'30px',padding:'10px'}}>Spending just 20 minutes a day consistently building small coding exercises speeds up conceptual mastery exponentially!</p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
