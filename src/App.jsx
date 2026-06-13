import React from 'react'
import { BrowserRouter, Route, Router, RouterProvider, Routes } from 'react-router-dom'
import Home from './home/Home'
import SignUp from './signUp/SignUp'
import Login from './Login/Login'
import Routing from './routing/Routing'

const App = () => {
  return (
    <RouterProvider router={Routing} ></RouterProvider>
      
    
  )
}

export default App
