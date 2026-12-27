import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import './index.css'
import App from './App'
import { BASENAME } from './lib/basename'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter basename={BASENAME || '/'}>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages already contain their HTML. `npm run dev` starts from an empty root.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
