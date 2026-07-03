import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider, CssBaseline } from '@mui/material'
import { Toaster } from 'react-hot-toast'
import { HelmetProvider } from 'react-helmet-async'
import { AuthProvider } from './context/AuthContext.jsx'
import { theme } from './theme/theme.js'
import { ScrollToTopButton } from './components/ScrollToTopButton.jsx'
import { ScrollToTopOnRoute } from './components/ScrollToTopOnRoute.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <HelmetProvider>
          <AuthProvider>
            <ScrollToTopOnRoute />
            <App />
            <ScrollToTopButton />
            <Toaster position="top-right" toastOptions={{ duration: 3500 }} />
          </AuthProvider>
        </HelmetProvider>
      </BrowserRouter>
    </ThemeProvider>
  </StrictMode>,
)
