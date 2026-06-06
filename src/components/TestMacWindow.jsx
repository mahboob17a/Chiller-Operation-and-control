// TestMacWindow.jsx
import React from "react";
import { Rnd } from "react-rnd";

export default function TestMacWindow() {
  return (
    <div style={{ 
        position: "relative", 
        width: "100vw", 
        height: "100vh", 
        background: "#f0f0f0" 
    }}>
      <Rnd
        default={{
          width: 400,
          height: 300,
          x: 300,
          y: 200
        }}
        bounds="parent"
        dragHandleClassName={null}
      >
        <div style={{ 
            background: "rgb(50, 50, 50)", 
            height: "100%", 
            color: "white",
            borderRadius: "1rem",
            overflow: "hidden"
        }}>
          <div style={{ 
              padding: "10px", 
              background: "#444", 
              cursor: "move" 
          }}>
            Drag Here
          </div>
          <div style={{ padding: "10px" }}>
            Content
          </div>
        </div>
      </Rnd>
    </div>
  );
}