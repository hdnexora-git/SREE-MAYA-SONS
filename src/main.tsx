import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import { router } from './app/router'
import '@fontsource-variable/inter/index.css'
import '@fontsource-variable/source-serif-4/index.css'
import './styles/globals.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
)

// Reuse the HTML written by the build only when it belongs to this exact address.
if (root.dataset.path === location.pathname && !location.hash && !location.search) hydrateRoot(root, app)
else createRoot(root).render(app)
