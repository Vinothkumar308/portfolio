import React from 'react'
import Skill from '../components/Skill'
import Projects from '../components/Projects'
import Contact from '../components/Contact'
import computer from "../assets/computer2.jpeg"

const Home = () => {

 function Resume(){
  const notification = document.querySelector(".notification")
  notification.classList.add("note")

  setTimeout(() => {
    notification.classList.remove("note")
  }, 3000);
 }
  return (
    <div className='home'>
       <div className="container">
           <div className="datails">
                <h2 className='head'>Hello,it's me</h2>
                <h2 className='name'>I am Vinothkumar</h2>
                <div className='role'><div className='role_1'>And I am </div><div className='role_2'>Fullstack Developer</div></div>
                <p className='about'>Aspiring web developer with a strong foundation in front-end and backend technologies.Passionate about building responsive,user-friendly websites and constantly improving my skills.Eager to join a dynamic team where i can contribute and grow professionally.Ready to work hard and make an impact</p>
                <div className="buttons">
                  <button><a href="https://github.com/Vinothkumar308"><i className="fa-brands fa-github"></i></a></button>
                  <button><a href="https://www.linkedin.com/in/vinothkumar308"><i className="fa-brands fa-linkedin-in"></i></a></button>
                  <button><a href="mailto:Vinothslm2003@gmail.com"><i className="fa-solid fa-envelope"></i></a></button>
                </div>
                <div className='more_about'><a href="/FileEnv/Vino_Resume.pdf" download onClick={()=>Resume()}>more about me</a></div>
                <div className='notification'>Downloading Resume...</div>
           </div>
           <div className="c_img"><img src={computer} alt="" /></div>
       </div>
       <div className="container_2" id="skill" name="skill"><Skill/></div>
       <div className="container_3" id="project" name="project"><Projects/></div>
       <div className="container_4" id="contact" name="contact"><Contact/></div>
    </div>
  )
}

export default Home