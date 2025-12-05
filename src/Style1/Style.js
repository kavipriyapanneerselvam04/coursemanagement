import React from 'react'
import "./Style.css"
const Style = () => {
  return (
    <div style={{background:"pink",height:"100vh"}}>
    <div>
      <style>
        {`
        .head2 {
          color:blue;
          text-align:center;
          background:red;
       }
      `}
      </style>
      
        <h1 style={{color:"blue",textAlign:"center",background:"purple"}}>Welcome to SKCT</h1>
        <h1 className='head2'>HELLO IT-B</h1>
        <h1 className='head3'>Good morning</h1>
    </div>
    </div>
  
  )
}

export default Style
