import { useState } from 'react'
import './App.css'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <div
          style={{
            border: "1px solid #ccc",
            borderRadius: "6px",
            padding: "10px 20px",
            width: "60px",
            margin: "0 auto 16px auto",
            fontSize: "1.5rem",
            textAlign: "center",
            background: "#15c0daff"
          }}
        >
          {count}
        </div>
     <button style={{color:'red'}} onClick={() => setCount((count) => count + 1)}>
          Increment
        </button>
        <button style={{color:'green'}}  onClick={() => setCount((count) => count - 1)}>
          Decrement
        </button>
        
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
