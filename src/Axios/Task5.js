import React, { useState } from 'react'
const Task5 = () => {
    const[num,setNum]=useState(0);
    const handleUpdate=()=>{
        setNum(num+1);
        if(num==3)
        {
            throw new Error("Danger");       
        }
    }
  return (
    <div>
      <center>
        <h1>{num}</h1>
      <button onClick={handleUpdate}>click</button>
      </center>
    </div>
  )
}

export default Task5