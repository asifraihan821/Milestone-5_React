import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import './index.css'
import AppRoutes from './Routes/AppRoutes.jsx';
import { AuthPovider } from './Context/AuthContext.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthPovider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthPovider>
  </StrictMode>,
)
