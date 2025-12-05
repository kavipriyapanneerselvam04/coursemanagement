import React from 'react'

const Orderlist = () => {
    const arr=["Dosa","Idly","Tandoori Chicken","Biriyani","naan","Paratha","Butterchicken","Aloo gobi","Appam","Egg rice"]
  return (
    <div>
       
      <h1>Hotel menu</h1>
      <h3>Lunch</h3>
      <ol>
        {
            arr.map((value,index)=>(
                  <li key={index}>{value}</li>
            ))
        }
      </ol>
     
    </div>
  )
}

export default Orderlist
