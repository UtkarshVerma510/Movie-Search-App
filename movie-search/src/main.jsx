import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { FavouritesProvider } from './FavouritesContext.jsx'

createRoot(document.getElementById('root')).render(
  <FavouritesProvider >
    <App />
  </FavouritesProvider>
  
)
