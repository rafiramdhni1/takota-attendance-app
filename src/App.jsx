import { Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'sonner'
import Login from './pages/Login.jsx'
import Main from './pages/Main.jsx'

export default function App() {
  return (
    <>
      {/* Error / status messages, centered top, per spec */}
      <Toaster position="top-center" richColors closeButton />

      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/main" element={<Main />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
