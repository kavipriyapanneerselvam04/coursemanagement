import { Button } from '@mui/material'
import React from 'react'
import { useNavigate } from 'react-router-dom'
const Login = () => {
     const navigate=useNavigate();
     const handleLogin=()=>{
        navigate("/Home",{state:{message:"hello kavi"}});
     }
  return (
    <div>
        <h1>Welcome to Login Page</h1>
        <form>
            <input type='text' name='name'id='name' placeholder='Enter the name:'></input>
            <Button onClick={handleLogin}>Login</Button>
        </form>
        </div>
  )
}
export default Login