import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Login from './components/Login'
import Sign2 from './components/Sign2'
import NavBar from './components/NavBar'
import { Toolbar } from '@mui/material'
import { Route, Routes } from 'react-router-dom'
import Signup from './components/Signup'
import Statebasic from './components/Statebasic'
import Name from './components/name'
import Api from './components/Api'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1>welcome</h1>

      <NavBar/>
      <Routes>
        <Route path='/' element={<Login />}/>
        <Route path='/s' element={<Sign2 />}/>
        <Route path='/state' element={<Statebasic/>}/>
        <Route path='/name' element={<Name/>}/>
        <Route path='/api' element={<Api/>}/>
      </Routes>
     
    </>
  )
}

export default App
