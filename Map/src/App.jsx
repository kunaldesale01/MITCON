import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import MapComponent from "./components/map";
import FreeMap from "./components/map";



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
<FreeMap />

    </>
  )
}

export default App
