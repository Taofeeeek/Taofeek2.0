import { useState } from 'react'
import Animations from '../Animations'
import './index.scss'
import resume from '../../assets/taofeek-resume.pdf'

const Experience = () => {
    const [letterClass,setletterClass] = useState('text-animate')

    return (
        <div className='container experience-page'>
            <div className='text-zone'>
                <h1>
                    <Animations 
                    letterClass={letterClass}
                    strArray={['W','o','r','k',' ','E','x','p','e','r','i','e','n','c','e']} idx={15}/>
                </h1>
                <h2>
                    <span id='highlight'>Coming Soon...</span>
                </h2>
                <p>
                    In the mean time you can <a id='download' href={resume} download={'taofeek-resume'}>download</a> my resume
                </p>
            </div>
        </div>
    )

}

export default Experience 