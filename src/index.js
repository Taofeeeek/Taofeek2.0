import React from 'react'
import ReactDOM from 'react-dom/client'
import './index.css'
import App from './App'
import reportWebVitals from './reportWebVitals'
import { BrowserRouter, HashRouter } from 'react-router-dom'

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(
  <React.StrictMode>
    <HashRouter>
      <body>
        <App />
        {/* <section className='animation-container'>
          <div className='mainApp'>
          
          </div>
          <span id='star'></span>
          <span id='star'></span>
          <span id='star'></span>
          <span id='star'></span>
          <span id='star'></span>
          <span id='star'></span>
          <div id='parallax'></div>
          <div id='parallax2'></div>
          <div id='parallax3'></div>
          <div id='parallax4'></div>
        </section> */}
      </body>
    </HashRouter>
  </React.StrictMode>
)

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals()
