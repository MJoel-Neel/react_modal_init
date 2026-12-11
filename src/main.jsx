import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { ModalContextProvider } from './components/modalContextProvider'


createRoot(document.getElementById('root')).render(
  <ModalContextProvider>
  <StrictMode>
      <App />
  </StrictMode>
  </ModalContextProvider>
)
