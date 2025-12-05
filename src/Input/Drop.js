import React, { useState } from 'react'

const Drop = () => {
    const [select,setSelect]=useState('');
    const options=[
        {value:"",label:"Select the value"},
        {value:"Python",label:"Python"},
        {value:"Java",label:"Java"},
        {value:"C",label:"C"},
        {value:"Ruby",label:"ruby"},
    
    
        {value:"React",label:"React"},
    ]
const handleChange=(e)=>
{
    setSelect(e.target.value)
}
    
  return (
   
    <div>
      <center>
      <select value={select} onChange={handleChange}>
        {
       options.map((value,index)=>(
                    <option key={index}value={value.value}>{value.label}</option>
            ))
})
        
      </select>
      {select &&<p>Selected Values is:{select}</p>}
      </center>
    </div>
  )
}

export default Drop
