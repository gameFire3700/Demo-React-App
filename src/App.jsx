import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-orange-400 text-5xl' > MY REACT APP </h1>
      <div className='animate-ping text-6xl'> @ </div>
    </>
  )
}

export default App
