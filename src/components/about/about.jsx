import React from 'react'
import './about.css'
import aboutimg from '../../assets/about.png'
import playicon from '../../assets/play-icon.png'
const about = ({setPlayState}) => {
  return (
    <div className='about'>
        <div className='about-left'>
            <img src={aboutimg} alt='' className='aboutimg'/>
            <img src={playicon} alt='' className='playicon' onClick={()=>{setPlayState(true)}}/>
        </div>
        <div className='about-right'>
            <h3>ABOUT UNIVERSITY</h3>
            <h2>Nurturing Tommorow's Leaders Today</h2>
            <p>Emback on a transformative educational journey with our
                university's comprehensive education programs.Our cutting  edge
                curriculam is designed to empower students with the knowledge,
                skills and experience needed to excel in the dynamic field of 
                education</p><p>
                With a focus on innovations,hands-on learning,and personalized
                mentorship,our programs prepare aspiring educators to make a
                meaningful impact in classrooms,schools,and coummunities.
                </p>
                <p>Whether you aspire to become a teacher,administrator,
                    counselor,or educational leader,our diverse range of programs
                    offers the perfect pathways to achieve your goals and unlock your
                    full potential in shaping the future of educaton.
                </p>
        </div>
    </div>
  )
}

export default about