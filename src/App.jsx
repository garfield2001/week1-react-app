import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <main className="container"> 
        <h1>Hello, MIT 307!</h1> 
        <p>My first React app for Week 1.</p> 
      </main> 
    </>
  )
}

export default App
