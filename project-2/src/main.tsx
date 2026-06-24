// Workaround #16.3a (from the component .md docs): do NOT wrap the Framer
// exports in React.StrictMode. The bundled framer-motion runtime stores init
// state in module scope and is not idempotent across the double-mount that
// StrictMode performs in development, which throws
// "mix Motion versions undefined with 11.x".
import { createRoot } from 'react-dom/client'
import './tokens.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
