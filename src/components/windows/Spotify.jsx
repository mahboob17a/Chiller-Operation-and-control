import React from 'react'
import MacWindow from './MacWindow'

const Spotify = ({
  windowName,
  setWindowsState
}) => {
  return (
    <MacWindow width='max(20vw,20rem)' height='max(20vh,20rem)'   windowName={windowName}
  setWindowsState={setWindowsState}   x={600}
  y={150}>
        <div className="spotify-window">
         <iframe
  data-testid="embed-iframe"
  style={{ borderRadius: "12px" }}
  src="https://open.spotify.com/embed/playlist/3QPHBVouzV1t75h9BRLZIH?utm_source=generator&theme=0"
  width="100%"
  height="352"
  frameBorder="0"
  allowFullScreen
  allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
  loading="lazy"
></iframe>
        </div>
    </MacWindow>
  ) 
}

export default Spotify