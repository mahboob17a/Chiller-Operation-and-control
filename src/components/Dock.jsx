import React from 'react'
import "./dock.scss"
const Dock = ({ windowsState, setWindowsState }) => {
  return (
    <footer className='dock'> 
        <div className="icon github" onClick={() =>
  setWindowsState(state => ({
    ...state,
    github: true
  }))
}> <img src="/doc-icons/github.svg" alt=""/></div>
        <div className="icon postman" onClick={() =>
  setWindowsState(state => ({
    ...state,
    postman: true
  }))
}> <img src="/doc-icons/postman.svg" alt=""/></div>
        <div className="icon spotify" onClick={() =>
  setWindowsState(state => ({
    ...state,
    spotify: true
  }))
}> <img src="/doc-icons/spotify-.svg" alt=""/></div>
        <div className="icon gmail" onClick={() =>
  setWindowsState(state => ({
    ...state,
    gmail: true
  }))
}> <img src="/doc-icons/gmail.svg" alt=""/></div> 
        <div className="icon vs-code" onClick={() =>
  setWindowsState(state => ({
    ...state,
    'vs-code': true
  }))
}> <img src="/doc-icons/vs-code.svg" alt=""/></div>
        <div className="icon vercel" onClick={() =>
  setWindowsState(state => ({
    ...state,
    vercel: true
  }))
}> <img src="/doc-icons/vercel.svg" alt=""/></div>
        <div className="icon snapchat" onClick={() =>
  setWindowsState(state => ({
    ...state,
    snapchat: true
  }))
}> <img src="/doc-icons/snapchat.svg" alt=""/></div>
        <div className="icon instagram" onClick={() =>
  setWindowsState(state => ({
    ...state,
    instagram: true
  }))
}> <img src="/doc-icons/instagram.svg" alt=""/></div>
        <div className="icon linkedin" onClick={() =>
  setWindowsState(state => ({
    ...state,
    linkedin: true
  }))
}> <img src="/doc-icons/linkedin.svg" alt=""/></div>
        <div className="icon chatgpt" onClick={() =>
  setWindowsState(state => ({
    ...state,
    chatgpt: true
  }))
}> <img src="/doc-icons/chatgpt.svg" alt=""/></div>
         <div className="icon deepseek" onClick={() =>
  setWindowsState(state => ({
    ...state,
    deepseek: true
  }))
}> <img src="/doc-icons/deepseek.svg" alt=""/></div>
    </footer>
  )
}

export default Dock