import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
import { Button } from '@mui/material'
const Get = () => {
 const [name,setName]=useState([])   
const[user,setUser]=useState('') 
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users/').then((res)=>{

            console.log(res.data)
            setName(res.data)
        })
    }, [])
    const handleChange=(e)=>{
           setUser(e.target.value)
    }
     
    const handlePost=()=>
    {
        try{
        if(user=='anand'){
        axios.post('https://jsonplaceholder.typicode.com/users/',{name:user}).then((res)=>{
            setName([...name,res.data])
        })
    }
    else{
        throw new Error('Danger')
    }
}
   catch(error)
   {
    console.log(error.message);
   }
    }
    const handlePut=()=>
    {
        axios.put('https://jsonplaceholder.typicode.com/users/1',{name:user}).then((res)=>
        {
             setName(res.data)
        })
    }
    const handleDelete=()=>
      {
          axios.delete('https://jsonplaceholder.typicode.com/users/1',{name:user}).then((res)=>
          {
               setName(res.data)
          })
      }
  return (
    <div>
{
      name.map((value,index)=>(
        <li key={index}>{value.name}</li>
      ))
    
    }
    {/* {name.name} */}
      
<input type='text' placeholder='Enter the name' value={user} onChange={handleChange}></input>
<Button onClick={handlePost}>Post</Button>
<Button onClick={handlePut}>Update</Button>
<Button onClick={handleDelete}>Delete</Button>

    </div>
  )
}
export default Get