import { Button } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom';


const Registers = () => {
     const navigate=useNavigate();
     const handleReg=()=>{
        navigate("/Login")
     }
  return (  
    <div>
        <h1>Welcome to Registers Page</h1>
        <form>
            <input type='text' name='name'id='name' placeholder='Enter the name:'></input>
            <Button onClick={handleReg}>Register</Button>
        </form>
        </div>
  )
}

export default Registers