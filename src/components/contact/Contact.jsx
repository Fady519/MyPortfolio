import React , {useRef} from 'react'
import './contact.css'
import emailjs from '@emailjs/browser'

import {MdOutlineEmail} from 'react-icons/md'
import {RiMessengerLine} from 'react-icons/ri'
import {BsWhatsapp} from 'react-icons/bs'


const ContactData = [
  {
    id:1,
    icon: <MdOutlineEmail />,
    title:"Email",
    info: "fadykaiser2004@gmail.com",
    link: "mailto:fadykaiser2004@gmail.com",
  },

  {
    id:2,
    icon: <RiMessengerLine />,
    title: "Messenger",
    info: "Fady_Kaiser",
    link: "https://m.me/fady.kaiser.2025?locale=ar_AR",
  },

  {
    id:3,
    icon: <BsWhatsapp />,
    title:"WhatsApp",
    info: "01201575765",
    link: "https://wa.me/201201575765" 
  }
]





export default function Contact() {

    const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm('service_8f3px09', 'template_pidxv5l', form.current, 'zT_B3bOgxKo2IqQdk')

    e.target.reset();

  };

  return (
    <>
      
      <section className='contact' id='contact'>

        <div className='top_section'>
          <h5> Get In Touch </h5>
          <h2> Contact Me </h2>
        </div>

        <div className='container contact_container'>

          <div className='contact_options'>
              {ContactData.map( ({id, icon , title , info , link}) => (

                <article key={id} className='contact_option'>
                    {icon}
                    <h4>{title}</h4>
                    <h5> {info} </h5>
                    <a href={link} target='_blank'> Send Message </a>
                </article>
              ))}
          </div>

          <form ref={form} onSubmit={sendEmail} action="">
            <input type='text' placeholder='Full Name' name='name'/>
            <input type='email' placeholder='Your Email' name='email'/>
            <textarea name = "message" rows={10} placeholder='Enter Your Message' id=''></textarea>
            <button className='btn btn-primary'> Send Message </button>
          </form>

        </div>

      </section>

    </>
  )
}
