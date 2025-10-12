import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Link, Route, Routes } from 'react-router-dom'
import { Home } from './pages/Home'
import { Agence } from './pages/Agence'
import { Projects } from './pages/Projects'
import { Navbar } from '../components/home/Navigation/Navbar'
import { FullScreenNav } from '../components/home/Navigation/FullScreenNav'


function App() {




  return (
    <>

      <div className='text-white'>

      

        {/* <Navbar/> */}
        <FullScreenNav/>
        {/* <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/agence' element={<Agence />} />
          <Route path='/projects' element={<Projects />} />
        </Routes> */}
      </div>
    </>
  )
}

export default App
