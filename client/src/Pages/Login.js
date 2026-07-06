import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';

const Login = () => {
  const navigate=useNavigate()
  const[userData,setUserData]=useState({
    email:"",
    password:"",
    role:""
  })
  const[errorMessage,setErrorMessage]=useState({})

  const handleChange=({target:{name,value}})=>{
    setUserData({...userData,[name]:value})
  }

  const handleSubmit=async(e)=>{
    e.preventDefault();
    const{email,password,role}=userData
    if (errorMessage) setErrorMessage("");
    try{
      const response=await axios.post('http://localhost:8080/user/login',{email,password,role});
      if(response.status==200||response.status==201){
        sessionStorage.setItem("user_id",response.data.id)
        sessionStorage.setItem("user_name",response.data.username)
        if(response.data.role=="user"){
          navigate("/user/dashboard")
        }
        else{
          navigate("/admin/dashboard")
        }
      }
    }
    catch(error){
      if(error.response && error.response.data){
        const errorNote=error.response.data
        if(errorNote=="User not found"){
          setErrorMessage({email:errorNote})
        }
        else if(errorNote=="Invalid email or password"){
          setErrorMessage({email:errorNote})
        }
      }
    }
  }

  return (
      <form class="login-form" onSubmit={handleSubmit}>
        <h1>Ready to build your dream schedule?</h1>
        <h1 style={{ marginBottom: '80px', fontWeight: 'bold' }}>Log in below!</h1>
        <div class="login-feilds">
        <section class="login-email">
          <p style={{color:'red'}}>{errorMessage.email}</p>
          <label for="email" style={{marginRight: '75px',fontWeight:'bold'}}>Email</label>
          <input type="email" name="email" required onChange={handleChange} style={{width:'230px',height:'34px'}} />
        </section>
        <section class="login-password">
          <label for="password" style={{marginRight: '37px',fontWeight:'bold'}}>Password</label>
          <input type="password" name="password" required onChange={handleChange} style={{width:'230px',height:'34px'}} />
        </section>
        <section class="login-role">
          <label for="role" style={{marginRight: '25px',fontWeight:'bold'}}>Select Role</label>
          <input type="radio" name="role" value="user" onChange={handleChange} id="user" />
          <label for="user" style={{marginRight: '20px'}}>User</label>  
          <input type="radio" name="role" value="admin" onChange={handleChange} id="admin"/>
          <label for="admin">Admin</label>    
        </section>
        </div>
        <button type="submit" class="btn btn-outline-primary" style={{width:'100px',height:'34px',marginTop:'20px',marginBottom:'15px'}}>Login</button>
        <p>Don't have an account?
          <Link to="/register" style={{textDecoration:'none'}}>Register</Link>
        </p>
      </form>
  );
};

export default Login;
