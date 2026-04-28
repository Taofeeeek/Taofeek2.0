import './index.scss'
import { useState, useEffect } from 'react'
import Animations from '../Animations'
import Profile from './Profile'

const Home = () => {
  const [letterClass, setletterClass] = useState('text-animate')
  const nameArray = [
    'T',
    'a',
    'o',
    'f',
    'e',
    'e',
    'k',
    ' ',
    'B',
    'r',
    'a',
    'i',
    'm',
    'o',
    'h',
  ]
  const [animation1Complete, setAnimation1Complete] = useState(false)
  const [animation2Complete, setAnimation2Complete] = useState(false)
  // const handleAnimationEnd = () => {setAnimationComplete(true);};
  const handleAnimationEnd = (event) => {
    if (event.animationName === 'textanimate') {
      setAnimation1Complete(true)
    }
    if (event.animationName === 'fadeIn') {
      setAnimation2Complete(true)
    }
  }

  return (
    <div className="container about-page">
      <Profile />
      <div className="text-zone">
        <h1>
          {/* <Animations letterClass={letterClass}
                    strArray={nameArray}
                    idx={15}/> */}
          Taofeek Braimoh
        </h1>
        <h2>Software Developer | Product Manager | Data Scientist</h2>
        <p>
          Hello! my name is <span id="highlight">Taofeek</span> and I am
          currently a graduate student at the{' '}
          <span id="highlight">University of South Florida</span> majoring in
          <span id="highlight"> Computer Science</span>. I enjoy learning new
          concepts to enhance my portfolio which includes{' '}
          <span id="highlight">Python</span>,
          <span id="highlight"> Javascript</span>,<span id="highlight"> C</span>
          ,<span id="highlight"> HTML5</span>,<span id="highlight"> CSS</span>,
          <span id="highlight"> SCSS</span>,
          <span id="highlight"> React.js</span>,
          <span id="highlight"> Feature Prioritization</span>,
          <span id="highlight"> A/B testing</span>,
          <span id="highlight"> User Research</span>, and{' '}
          <span id="highlight"> more</span>. As a motivated
          <span id="highlight"> software engineer</span> with a flair for{' '}
          <span id="highlight"> product management</span>, I bring a unique
          blend of technical expertise and strategic thinking to the table.
          <br></br> <br></br>
          Through rigorous coursework and hands-on projects, I've developed a
          foundation in <span id="highlight">software development</span>,{' '}
          <span id="highlight">problem-solving</span>, and{' '}
          <span id="highlight">teamwork</span>. My passion for creating
          user-centered solutions led me to independently tackle projects like
          this website. With a natural ability to
          <span id="highlight"> adapt</span> and{' '}
          <span id="highlight">learn quickly</span>, I thrive in dynamic
          environments. My strong{' '}
          <span id="highlight">communication skills</span>, honed through
          collaborative projects, complement my technical prowess. Eager to
          contribute my skills to a forward-thinking team, I am excited about
          the opportunity to innovate and grow.
        </p>
      </div>
    </div>
  )
}

export default Home
