import { useState } from 'react'
import './App.css'
import Navber from './Component/Navber'
import Banner from './Component/Banner'
import HeroSection from './Component/HeroSection'
import FloatingContactButtons from './Component/FloatingContactButtons'
import Pritflior from './Component/Protpolior'
import ServiceSection from './Component/ServiceSection'
import ServiceSection1 from './Component/ServiceSection1'
import AboutSection from './Component/AboutSection'
import ContactSection from './Component/ContactSection'
import Footer from './Component/Footer'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Navber/>
      <HeroSection/>
      <ServiceSection/>
      <ServiceSection1/>
      <AboutSection/>
      <Pritflior/>
      <ContactSection/>
      <Footer/>
      <FloatingContactButtons/>
    </>
  )
}

export default App
