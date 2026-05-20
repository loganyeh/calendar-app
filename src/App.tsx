// css
import './App.css'

import { Routes, Route } from 'react-router-dom'

// pages
import MainPage from './pages/MainPage'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<MainPage />} />
      </Routes>
    </>
  )
}

export default App
