import React from 'react'
import './about.css'
import {FaAward} from 'react-icons/fa'
import {FiUsers} from 'react-icons/fi'
import {VscFolderLibrary} from 'react-icons/vsc'
import About_Me from '../../assets/about-me.jpg'

export default function About() {
  return (
    <>
    
    <section className='about' id='about'>

      <div className='top_section'>
        <h5> Get To Know </h5>
        <h2> About Me </h2>
      </div>

      <div className='container about_container'>

        <div className='about_me'>

          <div className='about_me_img'>
            <img src= {About_Me} alt="" />
          </div>

        </div>

        <div className='about_content'>

          <div className='about_cards'>

            <div className='about_card'>
              <FaAward className='about_icon' />
              <h5> Experience </h5>
              <small> 3+ Years Working </small>
            </div>

            <div className='about_card'>
              <FiUsers className='about_icon' />
              <h5> Clients </h5>
              <small> 200+ WordWide </small>
            </div>

            <div className='about_card'>
              <VscFolderLibrary className='about_icon' />
              <h5> Projects </h5>
              <small> 15+ Completed </small>
            </div>


          </div>

          <p>
            I'm a passionate Front-End Developer with a strong focus on building clean, responsive,
            and user-friendly web interfaces. After mastering HTML, CSS, JavaScript, React, and Next.js,
            I’m currently expanding my skills into Back-End development using C#, SQL Server, and .NET Core.
            I love turning ideas into real projects, learning new technologies, and improving every day.
          </p>


          <a href='#contact' className='btn btn-primary'> Let's Talk </a>
          
        </div>

      </div>
    </section>
    
    </>
  )
}
