import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import LoginPage from './pages/Login'
import VideoConsulation from './pages/VideoConsulation'
import Complete from './pages/Complete'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route renders Login as well */}
        <Route path="/" element={<VideoConsulation/>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/login/complete" element={<Complete />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
