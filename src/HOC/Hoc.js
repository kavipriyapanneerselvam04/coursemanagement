import React from 'react'
import { useState } from 'react';
const updateComponent = (OriginalComponent) => {
    const NewComponent=(props)=>{
        const [num,setNum]=useState(2);
        const handleOut=()=>
        {
            setNum(num+1)
        }
        return <OriginalComponent num={num} handleOut={handleOut}{...props}/>
    }
 return NewComponent
}

export default updateComponent