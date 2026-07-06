import React from 'react';
import AdminSideBar from '../../Components/AdminSideBar';
import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const CreateCourse = () => {

  const navigate=useNavigate()
  const[CourseData,setCourseData]=useState({
    title:'',
    description:'',
    duration:''
  })

  const handleChange=({target:{name,value}})=>{
    setCourseData({...CourseData,[name]:value})
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();
    const{title,description,duration}=CourseData
    const data=await axios.post('http://localhost:8080/course/newcourse',{title,description,duration})
    console.log(data)
    if(data){
       navigate("/admin/viewcourses")
    }
  }

  return (
    <div>
      <AdminSideBar />
      <form class="register-form" onSubmit={handleSubmit}>
             <h1 style={{marginTop:'-160px'}}>Lay the groundwork!</h1>
             <h1 style={{ marginBottom: '80px', fontWeight: 'bold' }}>Create a course!</h1>
             <div class="register-feilds">
              <section>
                <label for="title"  style={{marginRight: '62px',fontWeight:'bold'}}>Course Name</label>
                <input type="text" name="title" style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
              </section>
              <section>
                <label for="description" style={{marginRight: '82px',fontWeight:'bold'}}>Description</label>
                <textarea name="description" rows={2} cols={2} style={{width:'230px'}} onChange={handleChange} required/>
              </section>
              <section>
                <label for="duration" style={{marginRight: '110px',fontWeight:'bold'}}>Duration</label>
                <input type="text" name="duration" style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
              </section>
             </div>
             <button type="submit" class="btn btn-outline-primary" style={{width:'200px',height:'36px',marginTop:'25px',marginBottom:'15px',backgroundColor:'rgb(43, 43, 121)',color:'white',border:'none'}}>Create Course</button>
          </form>
    </div>
  );
};

export default CreateCourse;
