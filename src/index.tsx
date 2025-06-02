import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'

import { CssBaseline } from '@mui/material'

import App from './App'
import { AuthProvider } from './context/AuthContext'
import AppTheme from './theme/AppTheme'

import './style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AppTheme>
        <AuthProvider>
          <CssBaseline />
          <App />
          <ToastContainer style={{ zIndex: 10000 }} />
        </AuthProvider>
      </AppTheme>
    </BrowserRouter>
  </React.StrictMode>
)
