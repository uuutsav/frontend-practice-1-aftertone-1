import { useState } from 'react'
import './App.css'
import ImageBackground from './components/ImageBackground'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ImageBackground />
    </>
  )
}

export default App
