import { useState } from 'react'
import HeartCanvas from './components/HeartCanvas'
import ControlPanel from './components/ControlPanel'
import './App.css'

function App() {
  const [k, setK] = useState(0.21)

  return (
    <div className="container">
      <h1 className="title">Happy Valentines!</h1>

      <div className="canvas-wrapper">
        <HeartCanvas k={k} />
      </div>

      <ControlPanel k={k} setK={setK} />
    </div>
  )
}

export default App
