import { useState } from 'react'
import './App.css'
import Login from './components/Login.jsx'
import Signup from './components/Signup.jsx'
import ForgotPassword from './components/ForgotPassword.jsx'

function App() {
  const [currentPage, setCurrentPage] = useState('login')

  return (
    <>
      {currentPage === 'login' ? (
        <Login 
          onSignupClick={() => setCurrentPage('signup')} 
          onForgotClick={() => setCurrentPage('forgot')}
        />
      ) : currentPage === 'signup' ? (
        <Signup onSigninClick={() => setCurrentPage('login')} />
      ) : (
        <ForgotPassword onBackClick={() => setCurrentPage('login')} />
      )}
    </>
  )
}

export default App
