import React,{useRef} from 'react'
import {Link} from 'react-router-dom'


const Header = () => {
  
  const show = useRef(null)
  const click = (e)=>{
    if(show.current){
      show.current.classList.toggle("uuuu")
    }
 }
 
  return (
     <div className='navbar'>
       <div className="header"><h1>Portfolio</h1></div>
        <div className='navlists'>
            <div className="menu"><i className='fa-solid fa-bars' onClick={click}></i></div>
            <ul className='uu' ref={show}>
                <li><Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>home</Link></li>
                <li><a href="#skill">skill</a></li>
                <li><a href="#project">Project</a></li>
                <li><a href="#contact">contact</a></li>
            </ul>
        </div>
    </div>
  )
}

export default Header