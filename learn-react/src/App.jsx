import { useState } from 'react'
import './App.css'
import { Router,Routes,Outlet } from 'react-router-dom'
import usercontextprovider from './context/UserContextProvider'
function App() {
  

  return (
    <usercontextprovider>
    
      <h1>React with chai and share is important</h1>
    </usercontextprovider>
  )
}

export default App
