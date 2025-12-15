import React from 'react'
import './services.css'

import { MdDesignServices } from "react-icons/md";
import { IoIosRocket } from "react-icons/io";
import { FaCode } from "react-icons/fa";



export default function Services() {
  return (
    <>

    <section className='service' id='service'>
      
      <div className='top_section'>
        <h5> What I Offer </h5>
        <h2> Services </h2>
      </div>

      <div className='container container_services'>

        <article className='card'>
          <MdDesignServices className='icon' />
          <h3> Web Design </h3>
          <p className='text-light'> I create modern, responsive, and user-friendly website designs with a clean UI/UX experience.</p>
        </article>

        <article className='card'>
          <IoIosRocket className='icon' />
          <h3> Fast Perfomance  </h3>
          <p className='text-light'> I optimize websites for speed and smooth performance using best-practice coding and optimization techniques.</p>
        </article>

        <article className='card'>
          <FaCode className='icon' />
          <h3> Clean Code </h3>
          <p className='text-light'> I write clean, structured, and maintainable code following industry standards and design patterns</p>
        </article>

      </div>

    </section>
      
    </>
  )
}
