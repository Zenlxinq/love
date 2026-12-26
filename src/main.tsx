import { createRoot } from 'react-dom/client'
import '@fontsource/mali/thai-400.css'
import '@fontsource/mali/thai-700.css'
import '@fontsource/mali/latin-400.css'
import '@fontsource/mali/latin-700.css'
import './styles.css'
import App from './App'
import { gift } from './gift'

document.title = gift.pageTitle
createRoot(document.getElementById('root')!).render(<App />)
