import React from 'react'
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './components/Home'
import Details from './components/Details'
import Contact from './components/Contact'
import Trainer from './components/Trainer'
import Section from './components/Section'
import LoginForm from './components/Login'

function App() {

  return (
    <>
      <Navbar/>
     <Routes>
       <Route path="/" element={<Home />} />
        <Route path="/facilities" element={<Details />} />
        <Route path="/section" elements={<Section/>} />
         <Route path="/trainer" element={<Trainer />} /> 
         <Route path="/contact" element={<Contact />} />
         <Route path="/login" element={<LoginForm />} />

     </Routes>


    </>
  )
}

export default App
