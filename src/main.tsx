import React from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import App from './App'
import { getPage } from './site'
import './index.css'

const root = document.getElementById('root')
if (!root) throw new Error('The portfolio root element is missing.')
const page = getPage(window.location.pathname)
document.title = page.title
const app = (
  <React.StrictMode>
    <App
      page={page}
      year={Number(root.dataset.year) || new Date().getFullYear()}
    />
  </React.StrictMode>
)

if (root.hasChildNodes()) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
