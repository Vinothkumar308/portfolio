import React, { useState } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {

  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [phone,setPhone] = useState('')
  const [subject,setSubject] = useState('')
  const [message,setMessage] = useState('')

  const handleSubmit = (e)=>{
       e.preventDefault()

      if (!name || !email || !phone || !subject || !message) {
          alert('Please fill in all fields.');
          return;
      }
      const serviceID = 'service_3qmflok'
      const templateID = 'template_804szup'
      const publicKey = 'SKmglj4H9E14nWxSi' 

       const templateParams = {
        from_name:name,
        from_email:email,
        to_name:'Vinothkumar',
        from_phone:phone,
        from_subject:subject,
        from_message:message,
       }

       emailjs.send(serviceID,templateID,templateParams,publicKey).then((response)=>{
        console.log("Email send successfully",response)
        alert('Message sent successfully!')
        setName('')
        setEmail('')
        setPhone('')
        setSubject('')
        setMessage('')
       }).catch((error)=>{
        console.log("Error sending email",error)
         alert('There was an error sending your message. Please try again.');
       })
  }

  return (
    <>
       <div className="contacthead"><h2>Contact Me</h2></div>
       <div className="contactflex">
            <div className="contactflex1">
                <h3 className='col'>Let's work together</h3>
                <p>I'm a web designer focused on creating clean, responsive designs that work across all devices. I'm open to freelance opportunities and collaborations — feel free to reach out through the form below</p>
                <div className="email"><i class="fa-solid fa-envelope"></i>Vinothslm2003@gmail.com</div>
                 <div className="phone"><i class="fa-solid fa-phone"></i>9344082908</div>
            </div>
            <div className="contactflex2">
                <form action="" onSubmit={handleSubmit}>
                    <input type="text" value={name} id="name" placeholder="Enter Your Name" onChange={(e)=>{setName(e.target.value)}} />
                    <input type="email" value={email} id="email" placeholder="Enter Your email" onChange={(e)=>{setEmail(e.target.value)}} />
                    <input type="tel" value={phone} id="tel" placeholder="Enter Your Number" onChange={(e)=>{setPhone(e.target.value)}}/>
                    <input type="text" value={subject} id="subject" placeholder="Enter Your subject" onChange={(e)=>{setSubject(e.target.value)}}/>
                    <textarea value={message} rows="5" placeholder="Your Message" required onChange={(e)=>{setMessage(e.target.value)}}></textarea>
                    <button type="submit">Send Message</button>
                </form>
            </div>
        </div>    
    </>
  )
}

export default Contact

// const serviceID = 'service_3qmflok'
      //  const templateID = 'template_804szup'
      //  const publicKey = 'SKmglj4H9E14nWxSi' 