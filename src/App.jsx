import Home from './components/home/Home'
import Nav from './components/nav/Nav'
import About from './components/about/About'
import Contact from './components/contact/Contact'
import Footer from './components/footer/Footer'
import Skills from './components/skills/Skills'
import Projects from './components/projects/Projects'
import Services from './components/services/Services'



function App() {


  return (
    <>
        <Nav />
        <Home />     
        <About />
        <Skills />
        <Services />
        <Projects />
        <Contact />
        <Footer />

    </>
  )
}

export default App
