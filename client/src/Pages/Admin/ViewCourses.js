import React, { useState } from 'react';
import AdminSideBar from '../../Components/AdminSideBar';
import { useEffect } from 'react';
import axios from 'axios';

const ViewCourses = () => {
  
  const[CourseData,setCourseData]=useState([])
  const[SearchQuery,setSearchQuery]=useState("")

  useEffect(()=>{
    getData()
  },[])

  const getData= async()=>{
     const courses=await axios.get('http://localhost:8080/course/allcourses')
     console.log(courses.data)
     setCourseData(courses.data)
  }

  const handleDelete=async(id)=>{
    const deletedCourse=await axios.delete(`http://localhost:8080/course/delete/${id}`)
    console.log(deletedCourse)
    if(deletedCourse){
      getData()
    }
  }

  const searchedCourses=CourseData.filter((course)=>
  course.title.toLowerCase().includes(SearchQuery.toLowerCase()))

  return (
    <div>
      <AdminSideBar />
      <div style={{marginBottom:'25px'}}>
        <input type="text" placeholder='Search by Course name...' 
        onChange={(e) => setSearchQuery(e.target.value)}
        value={SearchQuery}
        style={{borderRadius:'30px',height:'40px',width:'300px',textAlign:'center'}}></input>
      </div>
      <div class="view-parent">
        {(searchedCourses.length>0)?(searchedCourses.map((item)=>{
         return(
          <div key={item.id} class="view-child">
            <h3 style={{color:'rgb(36, 36, 128)'}}><b>{item.title}</b></h3>
            <p><b>Description: </b>{item.description}</p>
            <p><b>Duration: </b>{item.duration}</p>
            <button onClick={()=>handleDelete(item.id)}>Delete Course</button>
          </div>
        )}))
      :(
         <p style={{color:"red",textAlign:"center",fontSize:'25px',width:'100vw'}}>No matchings found!!</p>
      )}
      </div>
    </div>
  );
};

export default ViewCourses;
