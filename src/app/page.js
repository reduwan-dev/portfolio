import React from 'react'
import Hero from './Components/Hero'
import About from './Components/About'
import Skills from './Components/Skills'
import Work from './Components/Work'
import Contact from './Components/Contact'
import ScrollTopButton from './Components/ScrollTopButton'
import SocialFlower from './Components/SocialFlower'

const page = () => {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Work />
      <Contact />
      <ScrollTopButton />
      <SocialFlower />
    </div>
  )
}

export default page
