import React from 'react'
import './navbar.css'
import logo from '../../assets/logo.png'
import { useState } from 'react'
import { useEffect } from 'react'
import {Link} from 'react-scroll'
import menuicon from '../../assets/menu-icon.png'
const navbar = () => {
    const [sticky,setSticky]=useState(false);
    useEffect(()=>{
        window.addEventListener('scroll',()=>{
            window.scrollY>500?setSticky(true):setSticky(false);
        })
    },[]);
    const [mobilemenu,setmobilemenu]=useState(false);
    const togglemenu=()=>{
mobilemenu?setmobilemenu(false):setmobilemenu(true);
    }
  return (
    <nav className={`container ${sticky?'darknav':''}`}>
        <img src={logo} alt="" className='logo' />
        <ul className={mobilemenu?'':'hide-mobile-menu'}>
            <li><Link to="hero" smooth={true} offset={0} duration={500}>Home</Link></li>
            <li><Link to="program" smooth={true} offset={-260} duration={500}>Program</Link></li>
            <li><Link to="about" smooth={true} offset={-150} duration={500}>About Us</Link></li>
            <li><Link to="campus" smooth={true} offset={-260} duration={500}>Campus</Link></li>
            <li><Link to="testimonials" smooth={true} offset={-260} duration={500}>Testimonials</Link></li>
            <li><Link to='contact' smooth={true} offset={-260} duration={500} className='btn'>Contact Us</Link></li>
        </ul>
        <img src={menuicon} alt='' className='menuicon' onClick={togglemenu}/>
     </nav>
  )
}

export default navbar