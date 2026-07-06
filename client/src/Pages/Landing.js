import React from 'react'
import NavBar from '../Components/NavBar'
import bg from '../Assets/bg.png'

const Landing = () => {
  return (
    <div>
        <NavBar />
        <img src={bg} alt="image" class="landing-bg"></img>
        <h1 class="landing-h1" style={{fontWeight:'bold'}}>Small Steps! Smart Choices! Big Future!</h1>
    </div>
  )
}

export default Landing