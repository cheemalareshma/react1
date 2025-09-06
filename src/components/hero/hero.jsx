import React from 'react'
import './hero.css'
import darkarrow from '../../assets/dark-arrow.png'
const hero = () => {
  return (
    <div className='hero container' id='hero'>
    <div className='hero-text'>
        <h1>We ensure better education for a better  world</h1>
        <p>our cutting-edge curriculam is designed to empower the students with 
            knowledge,skills and experiences needed to excel in the dynamic field of educaton.
        </p>
        <button className='btn'>Explore More<img src={darkarrow} alt=''/></button>
        </div>
    </div>
  )
}

export default hero