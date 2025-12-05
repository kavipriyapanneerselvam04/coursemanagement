import React from 'react'

const Child = (props) => {
  return (
    <div>
      <h1>data from parent:{props.data3}</h1>
      <h1>data from parent:{props.data4}</h1>
    </div>
  )
}

export default Child
