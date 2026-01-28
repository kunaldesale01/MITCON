import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Empregister from './components/Empregister.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Empregister />
    </>
  )
}

export default App
