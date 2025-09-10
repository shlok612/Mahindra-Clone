import React from 'react'
import Hero from './components/Hero'
import About from './components/About'
import Navbar from './components/Navbar'
import Cars from './components/Cars'
import Contact from './components/Contact'
import Footer from './components/Footer'
import FeaturedSection from './components/FeaturedSection'

function App() {
  return (
    <main className='relative min-h-screen w-screen overflow-x-hidden bg-gradient-to-br from-[#374559] via-[#2a2d35] to-[#4a5362]'>
      <Navbar></Navbar>
      <Hero></Hero>
      <About></About>
      <Cars></Cars>
      <FeaturedSection></FeaturedSection>
      <Contact></Contact>
      <Footer></Footer>
    </main>
  )
}

export default App
