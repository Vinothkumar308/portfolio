import React from 'react'
import inventory from "../assets/inventory.jpg"
import cart from "../assets/cart.jpg"
import weather from "../assets/weather.jpg"
import game from "../assets/game.jpg"
import income from "../assets/income.jpg"
import calender from "../assets/calender.jpg"

const Projects = () => {
 

  return (
   <>   
       <div className="projecthead"><h1>Projects</h1></div>
       <div className="container_3_sub">
            <div className="project"><a href="https://github.com/Vinothkumar308/Inventory/tree/master"><img src={inventory} alt="" /></a></div>
            <div className="project"><a href="https://github.com/Vinothkumar308/cart_project_react/tree/main/src"><img src={cart} alt="" /></a></div>
            <div className="project"><a href="https://github.com/Vinothkumar308/Weather-project"><img src={weather} alt="" /></a></div>
            <div className="project"><a href="https://github.com/Vinothkumar308/tic-tac-toe-game"><img src={game} alt="" /></a></div>
            <div className="project"><a href="https://github.com/Vinothkumar308/income-tracker"><img src={income} alt="" /></a></div>
            <div className="project"><a href="https://github.com/Vinothkumar308/react-calender"><img src={calender} alt="" /></a></div>
      </div>
      <div className="ttt"><a href="https://github.com/Vinothkumar308?tab=repositories" target='_blank'>More Projects</a></div>
   </>
  )
}

export default Projects