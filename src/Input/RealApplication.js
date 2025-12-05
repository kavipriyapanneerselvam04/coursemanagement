import { Email } from '@mui/icons-material';
import { Button } from '@mui/material';
import React, { useState } from 'react'
const RealApplication = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const[name,setName]=useState('');
    const[mail,setMail]=useState('');
    const[pass,setpass]=useState('');
    const [nameError,setnameError]=useState(false)
    const [mailError,setmailError]=useState(false)
    const [passError,setpassError]=useState(false)

    const handleName=(e)=>
        {
            setName(e.target.value)
        }
        const handlemail=(e)=>
            {
                setMail(e.target.value)
            }
            const handlepass=(e)=>
                {
                    setpass(e.target.value)
   }
                const handleChange=(e)=>
                    {
                      setnameError(false) 
                    if(name==""&&mail==""&&pass=="")
                      {
                        alert("Form is Empty.........")
                     }  
                     else if(name.length<6){
                             setnameError(true)
                     } 
                     else if(!emailRegex.test(mail))
                     {
                        setmailError(true)
                        alert("Invalid email")
                     }
                     else if(pass.length<8){
                        setpassError(true)

                }
                else{
                    alert(`${name} ${mail}${pass}`)
                }
                    }
  return (
    <div>
        <center>
        <h1>Login</h1>
        <label>User Name: </label>
      <input type='text'value={name} placeholder='enter the UserName'onChange={handleName}></input><br/>
      {nameError&&<p style={{color:'grey'}}>User Name Should be 6 character</p>}
      <label>Email: </label>
      <input type='text' value={mail} placeholder='enter the Email'onChange={handlemail}></input><br/>
      {mailError&&<p style={{color:'grey'}}>Email contains special characters</p>}
      <label>Password: </label>
      <input type='text'value={pass} placeholder='enter the Password'onChange={handlepass}></input><br/>
      {passError&&<p style={{color:'grey'}}>Password Should be 8 character</p>}

      <Button onClick={handleChange}>Login</Button>
      </center>
    </div>
  )
}
export default RealApplication