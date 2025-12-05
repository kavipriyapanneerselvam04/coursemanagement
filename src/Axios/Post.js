import React from 'react'
import { useEffect } from 'react'
import axios from 'axios'
import { useState } from 'react'
const Post = () => {
const[num,setNum]=useState([]) 
    useEffect(() => {
        axios.get('https://jsonplaceholder.typicode.com/users').then((res)=>{

            console.log("The object",res.data)
            setNum(res.data)
        })
    }, [])
    
  return (
    <div>
{
  
      num.map((value,index)=>(
        <h1 key={index}>{value.name}</h1>
      ))}
    </div>
  )
}

export default Post