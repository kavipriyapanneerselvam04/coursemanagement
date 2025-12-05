import React from 'react'

const CompB = (props) => {
  return (
    <div>
      <h1>This is child</h1>
      <h1>data from parent:{props.data}</h1>
      <h1>data2 from parent:{props.data2}</h1>
    </div>
  )
}

export default CompB
