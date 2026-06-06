import React from 'react'
import "./nav.scss"
import DateTime from './DateTime'
const Nav = () => {
  return (
    <div className="nav">
      <div className="left">
        <div className="apple">
          <img src="./nav-icons/apple.svg" alt="" />
        </div>
        <div className="nav-item">
          <p>Zoe</p>
        </div>
        <div className="nav-item">
          <p>File</p>
        </div>
        <div className="nav-item">
          <p>Window</p>
        </div>
        <div className="nav-item">
          <p>Terminal</p>
        </div>
      </div>
      <div className="right">
        <div className="nav-icon">
         <img src="./nav-icons/wifi.svg" alt="" />
         <img src="./nav-icons/windows.svg" alt="" />
        </div>
        <div className="nav-item">
         <DateTime />
        </div>
        
      </div>
    </div>
  )
}

export default Nav