import React from 'react';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const navigate=useNavigate()
   
  const[userData,setUserData]=useState({
    username:"",
    email:"",
    password:"",
    confirm_password:"",
    mobile:"",
    role:""
  })
  const[errorMessage,setErrorMessage]=useState({})

  const handleChange=({target:{name,value}})=>{
    setUserData({...userData,[name]:value})
  }

  const handleSubmit= async(e)=>{
    e.preventDefault();
    const{username,email,password,confirm_password,mobile,role}=userData;
    if(password!=confirm_password){
      setErrorMessage({confirm_password:"Password Mismatch"})
    }
    else{
    setErrorMessage({[confirm_password]:""})
    try{
      const response=await axios.post('http://localhost:8080/user/register',{username,email,password,mobile,role})
      console.log(response)
      if(response.status==200 || response.status==201){
         sessionStorage.setItem("user_name",username)
        navigate('/')
      }
    }
    catch(error){
      if(error.response && error.response.data){
        const errorNote=error.response.data;
        if(errorNote=="Email already exists"){
          setErrorMessage({email:errorNote})
        }
        else if(errorNote=="Mobile number already exists"){
          setErrorMessage({mobile:errorNote})
        }
      }
    }
  }
  }

  return (
      <form class="register-form" onSubmit={handleSubmit}>
         <h1>Ready to take your first small step?</h1>
         <h1 style={{ marginBottom: '80px', fontWeight: 'bold' }}>Create your account below!</h1>
         <div class="register-feilds">
          <section>
            <label for="username" style={{marginRight: '120px',fontWeight:'bold'}}>Username</label>
            <input type="text" name="username"  style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
          </section>
          <section>
            <label for="email" style={{marginRight: '162px',fontWeight:'bold'}}>Email</label>
            <input type="email" name="email" style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
            <p style={{color:"red",fontSize:'15px',marginLeft:'112px'}}>{errorMessage.email}</p>
          </section>
          <section>
            <label for="password" style={{marginRight: '125px',fontWeight:'bold'}}>Password</label>
            <input type="password" name="password" style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
          </section>
           <section>
            <label for="confirm_password" style={{marginRight: '45px',fontWeight:'bold'}}>Confirm Password</label>
            <input type="password" name="confirm_password" style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
            <p style={{color:"red",fontSize:'15px',marginLeft:'112px'}}>{errorMessage.confirm_password}</p>
          </section>
          <section>
            <label for="mobile" style={{marginRight: '65px',fontWeight:'bold'}}>Mobile Number</label>
            <input type="tel" name="mobile" style={{width:'230px',height:'34px'}} onChange={handleChange} required/>
            <p style={{color:"red",fontSize:'15px',marginLeft:'182px'}}>{errorMessage.mobile}</p>
          </section>
          <section>
            <label for="role" style={{marginRight: '115px',fontWeight:'bold'}}>Select Role</label>
            <input type="radio" name="role" id="user" value="user" onChange={handleChange} required/>
            <label for="user" style={{marginRight: '20px'}}>User</label>  
            <input type="radio" name="role" id="admin" value="admin" onChange={handleChange} required/>
            <label for="admin">Admin</label>
          </section>
         </div>
         <button type="submit" class="btn btn-outline-primary" style={{width:'100px',height:'34px',marginTop:'20px',marginBottom:'15px'}}>Register</button>
         <p>Already have an account?
          <Link to="/login" style={{textDecoration:'none'}}>Login</Link>
         </p>
      </form>
  );
};

export default Register;