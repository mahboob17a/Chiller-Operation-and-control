import React from 'react'
import { Rnd } from 'react-rnd'
import "./windows.scss"

const MacWindow = ({ children, width = "30vw", height = "40vh", windowName, setWindowsState , x, y}) => {
    return (
        <Rnd
            default={{
                width: width,
                height: height,
                x: x,
                y: y,
            }}
        >
            <div className="window">
                <div className="nav">
                    <div className="dots">
                        <div onClick={() => setWindowsState(state => ({ ...state, [windowName]: false }))} className="dot red"></div>
                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>

                    <div className="title"><p>zoemarlowe - zsh</p></div>

                </div>
                <div className="main-content">
                    {children}
                </div>
            </div>
        </Rnd>
    )
}

export default MacWindow