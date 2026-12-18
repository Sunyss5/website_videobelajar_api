import Home from './pages/Home'
import { Routes, Route } from 'react-router'
import Login from './pages/Login'
import Register from './pages/Register'
function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/register" element={<Register/>}/>
      </Routes>
    </>
  )
}

export default App
