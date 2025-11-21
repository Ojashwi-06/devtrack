import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-4xl font-bold text-blue-600 text-center mb-8">
        Welcome to DevTrack! 🚀
      </h1>
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6">
        <h2 className="text-xl font-semibold mb-4">Applications Tracked: {count}</h2>
        <button 
          onClick={() => setCount(count + 1)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 w-full"
        >
          Add Application
        </button>
      </div>
      <p className="text-center mt-8 text-gray-500">
        Edit src/App.jsx and save to test HMR
      </p>
    </div>
  )
}

export default App