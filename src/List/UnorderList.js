import React from 'react'

const UnorderList = () => {
    const arr=["gulab jamun","Halwa","Mysore pak","Jalebi","Rasgulla","Burfi","Laddu","Besan","Payasam","Malpua"]
  return (
    <div>
      <h3>Sweet Varieties</h3>
      <ul>
        {arr.map((value,index)=>(
            <li key={index}>{value}</li>
        ))}
      </ul>
    </div>
  )
}

export default UnorderList
