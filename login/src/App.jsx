import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Signup from './components/Signup'
import ForgotPassword from './components/ForgotPassword'
import Dashboard from './components/Dashboard'

function App() {
  const [currentPage, setCurrentPage] = useState('login')

  return (
    <>
      {currentPage === 'login' ? (
        <Login 
          onSignupClick={() => setCurrentPage('signup')} 
          onForgotClick={() => setCurrentPage('forgot')}
          onSignInSuccess={() => setCurrentPage('dashboard')}
        />
      ) : currentPage === 'signup' ? (
        <Signup onSigninClick={() => setCurrentPage('login')} />
      ) : currentPage === 'forgot' ? (
        <ForgotPassword onBackClick={() => setCurrentPage('login')} />
      ) : (
        <Dashboard onLogout={() => setCurrentPage('login')} />
      )}
    </>
  )
}

export default App
