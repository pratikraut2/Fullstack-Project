import { Route, Routes } from 'react-router-dom'
import './App.css'
import Dashboard from './Dashboard'
import Welcome from './Welcome'
import Login from './Login'
import Register from './Register'
import Footer from './Footer'
import UpdateEmployee from './UpdateEmployee'

function App() {
  return (
    <div className="app-container">
      <main>
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/show/:id" element={<UpdateEmployee />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App
