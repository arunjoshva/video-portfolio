import './App.css'
import Contact from './components/Contact'
import FeaturedProject from './components/FeaturedProject'
import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import ProjectGallery from './components/ProjectGallery'
import Skills from './components/Skills'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  
  return (
    <main className='min-h-screen bg-[#09090B]'>

      <Header />

      <Hero />

      <FeaturedProject />

      <ProjectGallery />

      <Skills />

      <Contact />

      <Footer />      

      <WhatsAppButton />

    </main>
  )
}

export default App
