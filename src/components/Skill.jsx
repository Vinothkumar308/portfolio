import React from 'react'
import uiux from "../assets/uiux.jpg"
import webdesign from "../assets/webdesign.jpg"
import vedit from "../assets/vedit.jpg"

const Skill = () => {
  return (
    <div>
        <div className='s_head'><h1>Skill</h1></div>
        <div className='s_boxes'>
            <div className='skills'><img src={uiux} alt="" /><span>UI / UX</span></div>
            <div className='skills'><img src={webdesign} alt="" /><span>web development</span></div>
            <div className='skills'><img src={vedit} alt="" /><span>vedio editing</span></div>
        </div>
        <div className="skill_words">
            <ul className='move'>
                <li className='item item1'>Html and CSS</li>
                <li className='item item2'>Bootstrap</li>
                <li className='item item3'>Java Script</li>
                <li className='item item4'>React JS</li>
                <li className='item item5'>Python</li>
                <li className='item item6'>Mysql</li>
                <li className='item item7'>Django</li>
                <li className='item item8'>Vedio Editing basics</li>
            </ul>
        </div>
    </div>
  )
}

export default Skill