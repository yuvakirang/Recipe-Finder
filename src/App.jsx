import React, { useState } from 'react';
import "./App.css";
import Home from "./pages/Home"
import Navbar from './components/Navbar';

const App = () => {
  const [darkMode, setDrakMode] = useState(false)
  const [resetHome, setResetHome] = useState(false)

  const toggleDarkMode = () =>{
    const newMode = !darkMode;
    setDrakMode(newMode);
    document.body.classList.toggle("dark",newMode);
  }

  const handleHomeClick = ()=>{
    setResetHome((prev)=> !prev)
  }

  return (
    <div>
      <Navbar toggleDarkMode ={toggleDarkMode} darkMode={darkMode} onHomeClick = {handleHomeClick} />
      <Home resetHome={resetHome}/>
    </div>
  )
}

export default App