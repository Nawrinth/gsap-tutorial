import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'

const App = () => {
  return (
    <div className=' min-h-screen w-screen'>
      <Navbar/>
      <Hero/>
      <div className='h-screen bg-black'></div>
    </div>
  )
}

export default App