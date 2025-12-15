import React from 'react'
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaDribbble } from "react-icons/fa";




function HomeSoicals() {
  return (

    // <div className='home_socials'>
    //     <a href='#' target='_blank'> <FaLinkedin /> </a>
    //     <a href='#' target='_blank'> <FaGithub /> </a>
    //     <a href='#' target='_blank'> <FaDribbble /> </a>
    // </div>

    <div className="home_socials">
         <a href="https://www.linkedin.com/in/fady-kaiser/" target="_blank" rel="noopener noreferrer" data-tooltip="LinkedIn"><FaLinkedin /></a>
         <a href="https://github.com/Fady519" target="_blank" rel="noopener noreferrer" data-tooltip="GitHub"><FaGithub /></a>
         {/* <a href="#" target="_blank" rel="noopener noreferrer" data-tooltip="Dribbble"><FaDribbble /></a> */}
    </div>


  )
}

export default HomeSoicals
