import { useState } from 'react'
import './index.css'

function App() {
  
  const [count, setCount] = useState(0)

  const handleIncrement = () => {
    setCount((prevCount) => prevCount + 1)
  };

  const handleDecrement = () => {
    setCount((prevCount) => (prevCount > 0 ? prevCount - 1 : 0))
  };

  const handleReset = () => {
    setCount(0)
  };

  let message = null;

  if (count === 0) {
    message = <p className="text-red-500 font-medium mb-4">Minimum limit reached</p>
  }

  return (
    <>
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white shadow-lg rounded-2xl p-10 w-80 text-center">
        <h1 className="text-2xl font-bold text-black-800 mb-6">
          Counter Application
        </h1>

        {/* Counter Display */}
        <div className="text-5xl font-bold text-blue-600 mb-4">
          {count}
        </div>

        {message}

        {/* Buttons */}
        <div className="flex justify-center gap-3">
          <button
            onClick={handleDecrement}
            className="bg-red-500 hover:bg-red-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200">
            Decrement
          </button>

          <button
            onClick={handleReset}
            className="bg-gray-500 hover:bg-gray-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200">
            Reset
          </button>

          <button
            onClick={handleIncrement}
            className="bg-green-500 hover:bg-green-600 text-white font-semibold px-4 py-2 rounded-lg transition-colors duration-200">
            Increment
          </button>
        </div>
      </div>
    </div>
    </>
  )
}

export default App
