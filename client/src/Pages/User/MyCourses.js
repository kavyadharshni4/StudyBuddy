import axios from 'axios';
import React, { useEffect, useState } from 'react';
import UserSideBar from '../../Components/UserSideBar';

const MyCourses = () => {

  const[CourseData,setCourseData]=useState([])
  const[SearchQuery,setSearchQuery]=useState("")

  useEffect(()=>{
    getData()
  },[])

  const getData=async()=>{
    const user_id=sessionStorage.getItem("user_id");
    const courses=await axios.get(`http://localhost:8080/course/enrolledcourse/${user_id}`)
    console.log(courses.data)
    setCourseData(courses.data)
  }

  const handleUnenroll=async(id,title)=>{
    const confirmUser=window.confirm(`Are you sure you want to unenroll from this ${title}`)
    if(!confirmUser){
      return
    }
    const user_id=sessionStorage.getItem("user_id");
    const unenroll=await axios.delete(`http://localhost:8080/user/${user_id}/unenroll/${id}`)
    console.log(unenroll.data)
    setCourseData(CourseData.filter(unenroll=> unenroll.id!=id))
  }

  const searchedCourses=CourseData.filter((course)=>
  course.title.toLowerCase().includes(SearchQuery.toLowerCase()))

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
        {(searchedCourses.length>0)?(searchedCourses.map((item)=>{
         return(
          <div key={item.id} class="view-child">
            <h3 style={{color:'rgb(36, 36, 128)'}}><b>{item.title}</b></h3>
            <p><b>Description: </b>{item.description}</p>
            <p><b>Duration: </b>{item.duration}</p>
            <button onClick={()=>handleUnenroll(item.id,item.title)} >Unenroll Course</button>
          </div>
        )})
      ):(
        <p style={{color:"red",textAlign:"center",fontSize:'25px',width:'100vw'}}>No matchings found!!</p>
      )}
      </div>
    </div>
  );
};

export default MyCourses;
