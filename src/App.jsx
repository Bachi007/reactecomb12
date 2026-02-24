import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Login from './Login'
import Navbar from './Navbar'
import ViewProducts from './ViewProducts'
import AddProducts from './AddProducts'
import ManageProducts from './ManageProducts'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>}></Route>
          <Route path="view" element={<ViewProducts></ViewProducts>}></Route>
         <Route path="add" element={<AddProducts/>}></Route>
         
        <Route path="/admin" element={<Navbar/>}>
          <Route path="view" element={<ViewProducts></ViewProducts>}></Route>
          <Route path="add" element={<AddProducts/>}></Route>
          <Route path="manage" element={<ManageProducts/>}></Route>
        </Route>
      </Routes>
    </BrowserRouter>
    
    
    
        </>
  )
}

export default App
