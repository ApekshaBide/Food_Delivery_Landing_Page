import React from 'react'
import Home from './Component/Home'
import About from './Component/About'
import Work from './Component/Work'
import Testimonial from './Component/Testimonial'
import Contact from './Component/Contact'
import Footer from './Component/Footer'
import './App.css'
const App = () => {
  return (
    <div className='App'>
      <Home/>
      <About></About>
      <Work/>
      <Testimonial/>
      <Contact/>
      <Footer/>
    </div>
  )
}

export default App
