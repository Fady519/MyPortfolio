import React from 'react'
import './projects.css'

import IMG1 from '../../assets/portfolio1.jpg';
import IMG2 from '../../assets/portfolio2.jpg';
import IMG3 from '../../assets/portfolio3.jpg';
import IMG4 from '../../assets/portfolio4.jpg';
import IMG5 from '../../assets/portfolio5.png';
import IMG6 from '../../assets/portfolio6.jpg';

const DataItemsProjects = [
  {
    id: 1,
    image: IMG1,
    title: "Bookmarker Login",
    github: 'https://github.com/Fady519/Bookmarker_Login',
    demo : 'https://fady519.github.io/Bookmarker_Login/'
  },

  {
    id: 2,
    image: IMG2,
    title: "Grud Operations",
    github: 'https://fady519.github.io/Grud_Operations/',
    demo :'https://github.com/Fady519/Grud_Operations' 
  },

  {
    id: 3,
    image: IMG3,
    title: "Portfolio With HTML , CSS",
    github: 'https://fady519.github.io/HTML_And_CSS_Portfolio/',
    demo :'https://github.com/Fady519/HTML_And_CSS_Portfolio' 
  },

  {
    id: 4,
    image: IMG4,
    title: "To Do List",
    github: 'https://fady519.github.io/To-Do-List/',
    demo :'https://github.com/Fady519/To-Do-List' 
  },

  {
    id: 5,
    image: IMG5,
    title: "Bootstrap Practice",
    github: 'https://fady519.github.io/Bootstrap_Templete/',
    demo :'https://github.com/Fady519/Bootstrap_Templete' 
  },

  {
    id: 6,
    image: IMG6,
    title: "Portfolio Item 6",
    github: 'https://fady519.github.io/Bookmarker_Login/',
    demo :'https://github.com/Fady519/Bookmarker_Login' 
  },
]

export default function Projects() {
  return (
    <>

    <div className='projects' id='projects'>
      <div className = "top_section">
        
        <h5> Some of my Projects </h5>

        <h2> Projects </h2>

      </div>

      <div className='container projects_container'>

        {DataItemsProjects.map( ({id ,image , title , github , demo}) => (   

          <article key={id} className='portfolio_itm'>
          <div className='portfolio_item_img'>
            <img src={image} alt='' />
          </div>

          <h3> {title} </h3>

          <div className='portfolio_item_btns'>
            <a href={github} target='_blank' className='btn'> Github </a>
            <a href={demo} target='_blank' className='btn btn-primary'> Live Demo </a>
          </div>

        </article>))}


      </div>

    </div>
      
    </>
  )
}
