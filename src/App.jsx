import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8">
        <div className="flex justify-center gap-8 mb-8">
          <a href="https://vite.dev" target="_blank" rel="noopener noreferrer" className="transition-transform hover:scale-110">
            <img src={viteLogo} className="h-24 w-24" alt="Vite logo" />
          </a>
          <a href="https://react.dev" target="_blank" rel="noopener noreferrer" className="transition-transform hover:scale-110">
            <img src={reactLogo} className="h-24 w-24 animate-spin" style={{animationDuration: '20s'}} alt="React logo" />
          </a>
        </div>

        <h1 className="text-4xl font-bold text-center text-gray-800 mb-4">
          React + Vite + Tailwind + Firebase
        </h1>

        <p className="text-center text-gray-600 mb-8">
          Your modern web development stack is ready!
        </p>

        <div className="bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl p-6 text-white mb-6">
          <div className="text-center">
            <button
              onClick={() => setCount((count) => count + 1)}
              className="bg-white text-indigo-600 font-semibold py-3 px-8 rounded-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1 transition-all duration-200"
            >
              Count is {count}
            </button>
            <p className="mt-4 text-blue-100">
              Click the button to test React state management
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-blue-900 mb-2">⚛️ React</h3>
            <p className="text-sm text-blue-700">Modern UI library</p>
          </div>
          <div className="bg-indigo-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-indigo-900 mb-2">🎨 Tailwind CSS</h3>
            <p className="text-sm text-indigo-700">Utility-first styling</p>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg text-center">
            <h3 className="font-semibold text-purple-900 mb-2">🔥 Firebase</h3>
            <p className="text-sm text-purple-700">Backend as a service</p>
          </div>
        </div>

        <div className="text-center text-sm text-gray-500">
          Edit <code className="bg-gray-100 px-2 py-1 rounded">src/App.jsx</code> to get started
        </div>
      </div>
    </div>
  )
}

export default App
