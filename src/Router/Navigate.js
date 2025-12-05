import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Registers from './Registers'
import Login from './Login'
import Home from './Home'

const Navigate = () => {
  return (
    <div>
        <BrowserRouter>
          <Routes>
            <Route path='/'element={<Registers/>}></Route>
            <Route path='/Login'element={<Login/>}></Route>
            <Route path='/Home/:id/'element={<Home/>}></Route>
          </Routes>
        </BrowserRouter>
    </div>
  )
}

export default Navigate