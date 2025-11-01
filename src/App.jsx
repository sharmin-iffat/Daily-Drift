
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Footer from './Components/Footer'
import './App.css'
import Blog from './Components/Blog'
import Contact from './Components/Contact'
import Description from './Components/Description'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
// import React from 'react'

function App() {
  

  return (
    <>
    <Router>
      <div className="min-h-screen flex flex-col justify-between">
        <Navbar />
        <div className="flex-grow">
          <Routes>
          <Route path="/" element={
            <>           
            <Home />
            <Blog />
            <Contact />
            </>
            } />         
          <Route path="/description/:id" element={<Description />} />
        </Routes>
        </div>
      </div>
      
        
        
        
        <Footer />
      </Router>
      
    </>
  )
}

export default App
