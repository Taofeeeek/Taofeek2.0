import { useState } from 'react'
import Animations from '../Animations'
import './index.scss'
import resume from '../../assets/taofeek-braimoh-resume.pdf'
import { FaJs } from 'react-icons/fa6'
import { DiJavascript } from 'react-icons/di'
import { DiHtml5 } from 'react-icons/di'
import { DiCss3 } from 'react-icons/di'
import { DiPython } from 'react-icons/di'
import pythonpng from '../../assets/images/python.png'
import sqlpng from '../../assets/images/sql-server.png'
import css3png from '../../assets/images/css3.png'
import html5png from '../../assets/images/html5.png'
import jspng from '../../assets/images/JavaScript.png'
import reactpng from '../../assets/images/science.png'
import tensorflowpng from '../../assets/images/tensorflow.png'
import gitpng from '../../assets/images/git.png'
import typescriptpng from '../../assets/images/typescript.png'

const Experience = () => {
  const [letterClass, setletterClass] = useState('text-animate')

  return (
    <div className="container experience-page">
      <div className="text-zone">
        <h1>
          {/* <Animations 
                    letterClass={letterClass}
                    strArray={['W','o','r','k',' ','E','x','p','e','r','i','e','n','c','e']} idx={15}/> */}
          Skills
        </h1>
        <div className="skills-container">
          <img src={jspng} className="skill-icon" id="js" />
          <img src={html5png} className="skill-icon" id="html5" />
          <img src={css3png} className="skill-icon" id="css3" />
          <img src={pythonpng} className="skill-icon" />
          <img src={sqlpng} className="skill-icon" />
          <img src={reactpng} className="skill-icon" />
          <img src={tensorflowpng} className="skill-icon" />
          <img src={gitpng} className="skill-icon" />
          <img src={typescriptpng} className="skill-icon" />
        </div>
        <h1>Technical Tools</h1>
        <h2>{/* <span id="highlight">Coming Soon...</span> */}</h2>
        <p>
          In the mean time you can{' '}
          <a id="download" href={resume} download={'taofeek-braimoh-resume'}>
            download
          </a>{' '}
          my resume
        </p>
      </div>
    </div>
  )
}

export default Experience
