import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// #root contient le HTML pré-rendu au build (SEO, voir entry-server.tsx). Il est remplacé, pas hydraté : thème,
// univers et format du Hero dépendent du navigateur et différeraient du rendu du build.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
