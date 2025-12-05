import { Button } from '@mui/material';
import React, { useState } from 'react'
import { useEffect } from 'react'

const Useref = () => {
    const[name,setName]=useState(0);
    useEffect(() => {
        console.log("Mounting ......")
    }, [])
    useEffect(() => {
        console.log("Update ......")
    }, [name])
    useEffect(() => {
        console.log("Removing ......")
    }, [])
    const handleUp=()=>
    {
        setName(name+1)
    }
  return (
    <div>
                 <Button onClick={handleUp}>Update</Button>

    </div>
  )
}
export default Useref