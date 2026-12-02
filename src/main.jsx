import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { disableReactDevTools } from '@fvilers/disable-react-devtools';
import { AuthProvider } from './context/AuthProvider'
import { Routes, Route, BrowserRouter} from 'react-router-dom'

if (process.env.NODE_ENV === 'production') {
  disableReactDevTools();
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
    <AuthProvider>
      <Routes>
        <Route path='/*' element={<App />} />
      </Routes>
    </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
