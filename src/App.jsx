import React from 'react'
import { useState } from 'react'
import Dock from './components/Dock'
import "./app.scss"
import Spotify from './components/windows/Spotify'
import Nav from './components/Nav'
import Github from './components/windows/Github'
const App = () => {
  const [windowsState, setWindowsState] = useState({
    github: true,
    spotify: false,
    postman: false,
    gmail: false,
    'vs-code': false,
    vercel: false,
    snapchat: false,
    instagram: false,
    linkedin: false,
    chatgpt: false
  })

  return (
    <main> 
      <Nav />
      <Dock  windowsState={windowsState}
  setWindowsState={setWindowsState} />
      {windowsState.spotify && <Spotify windowName="spotify" setWindowsState={setWindowsState} />}
      {windowsState.github && <Github windowName="github" setWindowsState={setWindowsState} />} 
      
      
    </main>
    
  )
}

export default App