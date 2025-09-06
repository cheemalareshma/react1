import React, { useState } from 'react'
import Navbar from './components/navbar/navbar'
import Hero from './components/hero/hero'
import Programs from './components/programs/programs'
import Title from './components/title/title'
import About from './components/about/about'
import Campus from './components/campus/campus'
import Testimonials from './components/testimonials/testimonials'
import Contact from './components/contact/contact'
import Footer from './components/footer/footer'
import Video from './components/videoplayer/videoplayer'
const App = () => {
  const [playState,setPlayState]=useState(false);
  return (
    <div>
          <Navbar/>
          <Hero/>
          <div className='container'>
            <Title subtitle='Our PROGRAM' title='What We Offer'></Title>
          
          <Programs/>
            <About setPlayState={setPlayState}/>
               <Title subtitle='Gallery' title='Campus Photos'></Title>
          <Campus/>
           <Title subtitle='TESTIMONIALS' title='What students says'></Title>
 <Testimonials/>
            <Title subtitle='Contact Us' title='Get in Touch'></Title>
            <Contact/>
            <Footer/>
          </div>
          <Video playState={playState} setPlayState={setPlayState}/>

    </div>
  )
}

export default App

