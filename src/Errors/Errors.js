import { Button } from '@mui/material'
import React from 'react'
import { ErrorBoundary } from 'react-error-boundary'
import Know from './Know'
const Errors = () => {
  return (
    <div>
      <ErrorBoundary FallbackComponent={ErrorHandle}>
      <Know/>
      </ErrorBoundary>
    </div>
  )
}
const ErrorHandle=([error,resetErrorBoundary])=>{
    return(
        <>
        <p>Sometimes went wrong</p>
        <p>{error.message}</p>
        <Button Onclick={resetErrorBoundary}>Try again</Button>
        </>
    )
}
export default Errors