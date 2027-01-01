import { Routes, Route } from 'react-router-dom';


import Home from './pages/Home.jsx'
import SignUp from './pages/SignUp.jsx';
import LogIn from './pages/LogIn.jsx';
import './App.css'

function App() {

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/SignUp" element={<SignUp />} />
      <Route path="/LogIn" element={<LogIn />} />
    </Routes>
  )
}

export default App
