import { Button } from '@mui/material';
import React, { useState } from 'react'

const Static = () => {
    const[user,setUser] = useState("Kavi");
    const handlestat=()=>{
    alert(user)
    }
    const handleChange=(e)=>
    {
        setUser(e.target.value)
    }
    
  return (
    <div>
{user}
<input type='text'name='name' placeholder='enter name' value={user} onChange={handleChange}></input>
<Button onClick={handlestat}>click</Button>

    </div>
  )
}

export default Static