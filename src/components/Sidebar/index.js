import './index.scss'
import logo from '../../assets/images/OTB-Logo4.png'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { Link, NavLink } from 'react-router-dom'
import {
  faLinkedin,
  faInstagram,
  faGithub,
} from '@fortawesome/free-brands-svg-icons'
import { useState } from 'react'

const Sidebar = () => {
  const [showNav, setShowNav] = useState(false)
  return (
    <div className="side-bar">
      <div className="logo">
        <img src={logo} alt="lg" id="logo" />
      </div>
      <nav>
        <NavLink
          exact="true"
          activeclassName="active"
          className="about-link"
          to="/"
        >
          ABOUT
        </NavLink>
        <NavLink
          exact="true"
          activeclassName="active"
          className="exp-link"
          to="/experience"
        >
          PORTFOLIO
        </NavLink>
        <NavLink
          exact="true"
          activeclassName="active"
          className="contact-link"
          to="/contact"
        >
          CONTACT
        </NavLink>
      </nav>
      <ul id="socials">
        <li>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://www.linkedin.com/in/taofeek-braimoh/"
          >
            <FontAwesomeIcon icon={faLinkedin} color="#434b6d" />
          </a>
        </li>
        <li>
          <a target="_blank" rel="noreferrer" href="">
            <FontAwesomeIcon icon={faInstagram} color="#434b6d" />
          </a>
        </li>
        <li>
          <a
            target="_blank"
            rel="noreferrer"
            href="https://github.com/Taofeeeek"
          >
            <FontAwesomeIcon icon={faGithub} color="#434b6d" />
          </a>
        </li>
      </ul>
    </div>
  )
}

export default Sidebar
