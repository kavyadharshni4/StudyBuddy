import React from 'react';
import UserSideBar from '../../Components/UserSideBar';
import axios from 'axios';
import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AllCourses = () => {
  const navigate=useNavigate()
  const[CourseData,setCourseData]=useState([])
  const[SearchQuery,setSearchQuery]=useState("")

  useEffect(()=>{
    getData()
  },[])

  const getData= async()=>{
     const user_id=sessionStorage.getItem("user_id")
     const courses=await axios.get(`http://localhost:8080/course/allcourses/${user_id}`)
     console.log(courses.data)
     setCourseData(courses.data)
  }

  const handleEnroll=async(id)=>{
    const user_id=sessionStorage.getItem("user_id")
    const enroll=await axios.post(`http://localhost:8080/user/${user_id}/enroll/${id}`)
    console.log(enroll)
    setCourseData(CourseData.filter(enroll=>enroll.id!=id))
    if(enroll){
       navigate("/user/mycourses")
    }
  }

  const searchedCourses=CourseData.filter(
    (course)=> course.title.toLowerCase().includes(SearchQuery.toLowerCase())
  )

  return (
    <div >
      <UserSideBar />
      <div style={{marginBottom:'25px'}}>
        <input type="text" placeholder='Search by Course name...' 
        onChange={(e) => setSearchQuery(e.target.value)}
        value={SearchQuery}
        style={{borderRadius:'30px',height:'40px',width:'300px',textAlign:'center'}}></input>
      </div>
      <div class="view-parent">
        {(searchedCourses.length>0)?  (searchedCourses.map((item)=>{
         return(
          <div key={item.id} class="view-child">
            <h3 style={{color:'rgb(36, 36, 128)'}}><b>{item.title}</b></h3>
            <p><b>Description: </b>{item.description}</p>
            <p><b>Duration: </b>{item.duration}</p>
            <button style={{backgroundColor:"green",borderColor:"green"}} onClick={()=>handleEnroll(item.id)}>Enroll Course</button>
          </div>
        )}))
      :(<p style={{color:"red",textAlign:"center",fontSize:'25px',width:'100vw'}}>No matchings found!!</p>)}
      </div>
    </div>
  );
};

export default AllCourses;
