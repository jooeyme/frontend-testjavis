import './App.css'
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import ProtectedRoute from './components/ProtectedRoute'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Register from './pages/Register'
import { SunIcon, MoonIcon } from '@heroicons/react/24/outline'

function App() {

  const [dark, setDark] = useState(false);

  useEffect(() => {
    if (dark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [dark]);

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors duration-300">
        <button
          onClick={() => setDark(!dark)}
          className="absolute top-6 right-6 z-50 p-2.5 rounded-full bg-white dark:bg-gray-800 text-gray-500 hover:text-indigo-600 dark:text-gray-400 dark:hover:text-amber-400 shadow-md transform hover:scale-110 active:scale-95 transition-all duration-300 ring-1 ring-gray-900/5 dark:ring-white/10 cursor-pointer"
          aria-label="Toggle Dark Mode"
        >
          {dark ? <SunIcon className="size-6" /> : <MoonIcon className="size-6" />}
        </button>
        <Routes>
          <Route path='/' element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path='/dashboard' element={<ProtectedRoute> <Dashboard /> </ProtectedRoute>} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
