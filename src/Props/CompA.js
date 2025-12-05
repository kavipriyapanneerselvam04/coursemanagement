import React from 'react'
import CompB from './CompB'

const CompA = () => {
  return (
    <div>
      <h1>This is parent</h1>
      <CompB data="kavi" data2="priya"/>
    </div>
  )
}

export default CompA
