import { Button } from '@mui/material';
import React, { useState } from 'react'

const Useeff = () => {
    const [num,setNum] =useState(6);
    const handleOut=()=>
        {
            setNum(num+1);
        }
        const handleIn=()=>
            {
                setNum(num-1);
            }
  return (
    <div>
        <center>
        <Button onClick={handleOut}>Increment</Button>
        <h1>{num}</h1>
        <Button onClick={handleIn}>decrement</Button>
        </center>

    </div>
  )
}

export default Useeff