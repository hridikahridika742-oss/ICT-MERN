import { Button, TextField } from '@mui/material'
import React, { useState } from 'react'
import Name from './name'

const Statebasic = () =>{
var[name,setname]=useState("hridika")
var[a,seta]=useState()

const inputtHandler=(e)=>{
    setname(e.target.value)
}

const submit=()=>{
  seta(Name);

}

    

  return (
    <div>
        <br /><br /><br />
        <h1>welcome {a}</h1>
        <TextField variant='outlined' onChange={inputtHandler}/><br /><br />
        <Button variant='contained' onClick={submit}>add</Button>
        
        
    </div>
  )
}

export default Statebasic