import './index.scss'
import Animations from '../Animations'
import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'

const Contact = () => {
    const [letterClass,setletterClass ] = useState('text-animate')
    const refForm = useRef()
    const sendEmail = (e)=>{
        e.preventDefault()

        emailjs.sendForm(
                'default_service',
                'template_7iboxsj',
                refForm.current,
                'Z_kQDVTwdM9_dLAY7'
            )
            .then(
                ()=> {
                    alert('Message sent')
                    window.location.reload(false)
                },
                ()=>{
                    alert('Message failed to send')
                }
            )
    }
    return(
        <div className='container contact-page'>
            <div className='text-zone'>
                <h1>
                    <Animations
                    letterClass={letterClass}
                    strArray={['L','e','t','\'','s',' ','T','a','l','k','!']} 
                    idx={15}
                    />
                </h1>
                <div className='contact-section'>
                    <p>
                    I built this website from the ground up using self-taught concepts of <span id='highlight'>React.Js</span>. 
                    My intention is to secure an <span id='highlight'>internship</span> as a <span id='highlight'>Software Developer </span> 
                    or <span id='highlight'>Product Manager</span> in the <span id='highlight'>summer of 2024</span>. Before then, I would have completed relevant graduate-level 
                    courses at the <span id='highlight'>University of South Florida</span>'s <span id='highlight'>Master of Computer Science </span>
                    program and bolstered my knowledge of computer theory. I am a practical learner and I thrive in environments where 
                    I am challenged and taken out of my comfort zone, which is why I am currently pursuing <span id='highlight'>internship roles</span>. 
                    I am excited to speak with <span id='highlight'>potential recruiters</span>, please fill out the contact form and let's talk about why I'll be a great addition to your team!
                    </p>
                    <div className='contact-form'>
                        <form ref={refForm} onSubmit={sendEmail}>
                            <ul id='contact-form'>
                                <li className='identifier'>
                                    <input type='text' name='name' placeholder='Name' required/>
                                </li>
                                <li className='identifier'>
                                    <input type='email' name='email' placeholder='E-mail' required/>
                                </li>
                                <li>
                                    <input type='text' name='subject' placeholder='Subject' required/>
                                </li>
                                <li>
                                    <textarea name='message' placeholder='Message' required/>
                                </li>
                                <li>
                                    <input type='submit' className='button' value={'SEND'}/>
                                </li>
                            </ul>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Contact