import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css' // ถ้ามี

const root = createRoot(document.getElementById('root'))
root.render(<App />)