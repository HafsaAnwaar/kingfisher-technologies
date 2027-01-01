import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.tsx'
import './styles/fonts.css'
import './styles/kingfisher.css'
import './styles/tokens.css'
import './index.css'

const root = document.getElementById('root')!
// The build prerenders every page. The development server starts from an empty root.
const prerendered = root.firstElementChild !== null
const app = (
  <StrictMode>
    <BrowserRouter>
      <App prerendered={prerendered} />
    </BrowserRouter>
  </StrictMode>
)

if (prerendered) hydrateRoot(root, app)
else createRoot(root).render(app)
