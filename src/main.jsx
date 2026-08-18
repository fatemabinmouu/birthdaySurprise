import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

/* Tells the stylesheet it's safe to hide reveal targets. If this script never
   runs, the class is never added and every section stays visible — the page
   degrades to plain, readable content instead of a blank screen. */
document.documentElement.classList.add('reveal-on')

/* Scroll starts locked: the envelope is a doorway, not a section to scroll past. */
document.documentElement.classList.add('is-locked')

/* Land at the top on refresh rather than wherever she left off. */
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
