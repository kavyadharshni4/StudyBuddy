import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Profile = () => {

  const navigate=useNavigate()
  const[userData,setUserData]=useState({})

  useEffect(()=>{
    getUserData()
  },[])

  const getUserData=async()=>{
    const user_id=sessionStorage.getItem("user_id")
    const user=await axios.get(`http://localhost:8080/user/${user_id}`)
    console.log(user.data)
    setUserData(user.data)
  }

  const handleChange=async({target:{name,value}})=>{
    setUserData({...userData,[name]:value})
  }

  const handleUpdate=async()=>{
   const user_id=sessionStorage.getItem("user_id")
   const{username,email,password,mobile}=userData
   const UpdatedUser=await axios.put(`http://localhost:8080/user/update/${user_id}`,{username}) 
   console.log(UpdatedUser.data)
  }

  const handleDelete=async()=>{
    const user_id=sessionStorage.getItem("user_id")
    const deletedUser=await axios.delete(`http://localhost:8080/user/delete/${user_id}`)
    if(deletedUser){
      navigate("/")
    }
  }
  return (
    <div>
      <div class="register-form">
               <h1 style={{ marginBottom: '80px', fontWeight: 'bold' }}>Welcome to your profile settings!</h1>
               <div class="register-feilds">
                <section>
                  <label for="username" style={{marginRight: '120px',fontWeight:'bold'}}>Username</label>
                  <input type="text" name="username" value={userData.username} onChange={handleChange} style={{width:'230px',height:'34px'}}  required/>
                </section>
                <section>
                  <label for="email" style={{marginRight: '162px',fontWeight:'bold'}}>Email</label>
                  <input type="email" name="email" value={userData.email} style={{width:'230px',height:'34px'}}  disabled/>
                </section>
                <section>
                  <label for="password" style={{marginRight: '125px',fontWeight:'bold'}}>Password</label>
                  <input type="password" name="password" value={userData.password} style={{width:'230px',height:'34px'}}  disabled/>
                </section>
                <section>
                  <label for="mobile" style={{marginRight: '65px',fontWeight:'bold'}}>Mobile Number</label>
                  <input type="tel" name="mobile" value={userData.mobile} style={{width:'230px',height:'34px'}}  disabled/>
                </section>
               </div>
               <button class="btn btn-outline-primary" onClick={handleUpdate} style={{width:'200px',height:'34px',marginTop:'20px',marginBottom:'15px'}}>Update Account</button>
               <button class="btn btn-outline-danger" onClick={handleDelete} style={{width:'200px',height:'34px',marginTop:'6px',marginBottom:'15px'}}>Delete Account</button>
            </div>
    </div>
  );
};

export default Profile;
