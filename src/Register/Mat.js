import { AppBar, Toolbar, Typography } from '@mui/material'
import React from 'react'
import '../Register/Register.css'
const Mat = () => {
  return (
    <div>
      <AppBar className='body'>
        <Toolbar>
            <Typography variant='h1'>
                 SignIn
            </Typography>
        </Toolbar>
      </AppBar>
    </div>
  )
}

export default Mat
