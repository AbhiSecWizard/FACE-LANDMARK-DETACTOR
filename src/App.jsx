import React, { useRef } from 'react';
import * as tf from '@tensorflow/tfjs';
import * as facemesh from '@tensorflow-models/facemesh';
import Webcam from 'react-webcam';
import './App.css'
import { drawMesh } from './utilities';

function App() {
  const webcamRef= useRef(null)
  const canvasRef= useRef(null)
  // LOAD FACE CAMERA
const runFacemesh = async () => {
  const net = await facemesh.load({
    inputResolution: { width: 640, height: 480 },
    scale: 0.8,
  });
  setInterval(()=>{
    detect(net)
  },100)
};

// DETECT FUNCTION
const detect = async (net) =>{
  if(typeof webcamRef.current !== "undefined" && webcamRef.current !== null && webcamRef.current.video.readyState===4){
    const video = webcamRef.current.video;
    const videoWidth = webcamRef.current.video.videoWidth;
    const videoHeight = webcamRef.current.video.videoHeight;
     
    webcamRef.current.video.width = videoWidth;
    webcamRef.current.video.height = videoHeight;
    
    canvasRef.current.width = videoWidth;
    canvasRef.current.height = videoHeight;
    const face = await net.estimateFaces(video)
    // console.log(face)
    const ctx = canvasRef.current.getContext("2d")
    drawMesh(face,ctx)
  }
}
 runFacemesh()
  return (
    <div className="App">
      <header style={{}}>
     <Webcam
  ref={webcamRef}
  style={{
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "20px",
    boxShadow: "0 8px 30px rgba(0,0,0,0.3)",
    zIndex: 9,
    width: 640,
    height: 480,
  }}
/>

     <canvas
  ref={canvasRef}
  style={{
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    borderRadius: "20px",
    zIndex: 10,
    width: 640,
    height: 480,
    pointerEvents: "none", // Let mouse events pass through to webcam
  }}
/>

    </header>
    </div>
  )
}

export default App
