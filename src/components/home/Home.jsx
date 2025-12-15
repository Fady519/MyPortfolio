import React from 'react'
import './home.css'
import Me from '../../assets/me.jpg'
import CV from '../../assets/Fady_Kaiser_Resume.pdf'
import HomeSoicals from './HomeSoicals'



function Home() {

  return (

    <div className='home'>
      
      <div className='container home_container'>

        <h4> Hello I am</h4>
        <h1> Fady Kaiser </h1>
        <h4 className='text-light'> Full Stack Developer </h4>

        <div className='btns'>
          <a href = {CV} className='btn'download > Download CV </a>
          <a href = '#' className='btn btn-primary'> Let's Talk </a>
        </div>

        <div className='me'>
          <img src = {Me} alt='' />
        </div>

        <a href='#about' className='scroll_down'> Scroll Down </a>

        <HomeSoicals />

      </div>

    </div>


  )
}

export default Home
