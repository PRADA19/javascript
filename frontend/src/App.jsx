import React from 'react'
import User from './components/User'
import State from './hooks/State'
import  Form from'./hooks/Form'
import Home from './pages/Home'
import About from'./pages/About'
import Services from'./pages/Services'
import Contact from'./pages/Contact'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
const App = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/about" element={<About/>}/>
        <Route path="/services" element={<Services/>}/>
        <Route path="/contact" element={<Contact/>}/>
      </Routes>
      <Navbar/>

      <h1>PRADA</h1>
      <Form/>
      <State/>
      <User name="PRADA" age="19" />
  
    </div>
  )
}

export default App
