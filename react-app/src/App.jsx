import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'
import './App.css'
import LogIn from './components/LogIn.jsx'
import Home from './templates/Home.jsx'
import SignUp from './components/SignUp.jsx'
import './components/LoginSignup.css'
import ProtectedRoute from './protectedRoutes/ProtectedRoute.jsx'
import Header from './components/Header.jsx'
import { useState } from 'react'
import Todos from './templates/todos.jsx'
import FileUpload from './templates/FileUpload.jsx'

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
          <Route path="/fileupload" element={<FileUpload/>} />

          {/* Protected Routes */}
          <Route
          path="/" 
          element={
          <ProtectedRoute>
              <Home/>
          </ProtectedRoute>
          } />
          <Route 
          path="/api/todos"
          element={
            <ProtectedRoute>
              <Todos/>
            </ProtectedRoute>
          } />
        </Routes>
    </Router>
    </>
  )
}

export default App