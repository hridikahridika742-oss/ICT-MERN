import { Button, TextField } from '@mui/material'
import React from 'react'

const Sign2 = () => {
  return (
    <div>
        <TextField label="name" variant="outlined" /><br /><br />
        <TextField label="email" variant="outlined" /><br /><br />
        <TextField label="password" variant="outlined" /><br /><br />
        <Button variant="contained">Contained</Button>
    </div>
  )
}

export default Sign2