import React from 'react'
import { Button } from '@mui/material'
const Material = () => {
  return (
    <div>
      <Button variant="text">Text</Button>
<Button variant="contained">Contained</Button>
<Button variant="outlined">Outlined</Button>
<Button>Primary</Button>
<Button disabled>Disabled</Button>
<Button href='#text-buttons'>Link</Button>
<Button color="secondary">Secondary</Button>
<Button variant="contained" color="success">
  Success
</Button>
<Button variant="outlined" color="error">
  Error
</Button>
    </div>
  )
}

export default Material
