import React, { useRef } from 'react'
import './testimonials.css'
import nexticon from '../../assets/next-icon.png'
import backicon from '../../assets/back-icon.png'
import user1 from '../../assets/user-1.png'
import user2 from '../../assets/user-2.png'
import user3 from '../../assets/user-3.png'
import user4 from '../../assets/user-4.png'
const testimonials = () => {
    const slider=useRef();
    let tx=0;
    const slideforward=()=>{
      if(tx>-50){
        tx-=25;
      }
      slider.current.style.transform=`translateX(${tx}%)`
    }
    const slidebackward=()=>{
         if(tx<0){
        tx+=25;
      }
      slider.current.style.transform=`translateX(${tx}%)`
    }
  return (
    <div className='testimonials'>
      <img src={nexticon} alt='' className='nextbtn' onClick={slideforward}/>
      <img src={backicon} alt='' className='backbtn' onClick={slidebackward}/>
      <div className='slider'>
        <ul ref={slider}>
            <li><div className='slide'>
                <div className='user-info'>
                    <img src={user1} alt=''/>
                    <div>
                        <h3>william jackson</h3>
                        <span>Edusity ,USA</span>
                    </div> 
                </div>
                <p>choosing to pursue my degree at Edusity was one of
                    the best decision I've ever made.The supportive 
                    community.state-of-art facilities ,and commitment
                    to academic excellance have truly exceeded my 
                    expectations.
                </p>
                 </div>
                </li>
                <li><div className='slide'>
                <div className='user-info'>
                    <img src={user2} alt=''/>
                    <div>
                        <h3>william jackson</h3>
                        <span>Edusity ,USA</span>
                    </div> 
                </div>
                <p>choosing to pursue my degree at Edusity was one of
                    the best decision I've ever made.The supportive 
                    community.state-of-art facilities ,and commitment
                    to academic excellance have truly exceeded my 
                    expectations.
                </p>
                 </div>
                </li>
                <li><div className='slide'>
                <div className='user-info'>
                    <img src={user3} alt=''/>
                    <div>
                        <h3>william jackson</h3>
                        <span>Edusity ,USA</span>
                    </div> 
                </div>
                <p>choosing to pursue my degree at Edusity was one of
                    the best decision I've ever made.The supportive 
                    community.state-of-art facilities ,and commitment
                    to academic excellance have truly exceeded my 
                    expectations.
                </p>
                 </div>
                </li>
                <li><div className='slide'>
                <div className='user-info'>
                    <img src={user4} alt=''/>
                    <div>
                        <h3>william jackson</h3>
                        <span>Edusity ,USA</span>
                    </div> 
                </div>
                <p>choosing to pursue my degree at Edusity was one of
                    the best decision I've ever made.The supportive 
                    community.state-of-art facilities ,and commitment
                    to academic excellance have truly exceeded my 
                    expectations.
                </p>
                 </div>
                </li>
                </ul>
    </div>
    </div>
   
  )
}

export default testimonials
