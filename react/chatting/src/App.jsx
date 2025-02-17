// import './App.css'
import SignUp from './SignUp'
import LogIn from './Login'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import ProtectedRoute from './protectedroutes/ProtectedRoute'
import Header from './Header'
import { useState } from 'react'
import Home from './Home'
import Cart from './Cart'
import './Style.css'
import Order from './Order'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  return (
    <>
    
      <Router>
        <Header isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />
          <Routes>
            {/* Public Routes */}
            <Route path="/login" element={<LogIn />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/" element={<Home/> } />

            {/* Protected Routes */}
            <Route path="/cart" element={
              <ProtectedRoute>
                <Cart/>
              </ProtectedRoute>
            } />
            <Route path="/order" element={
              <ProtectedRoute>
                <Order/>
              </ProtectedRoute>
            } />
          </Routes>
        </Router>
    </>
  )
}

export default App
