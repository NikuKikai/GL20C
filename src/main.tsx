import React from 'react'
import ReactDOM from 'react-dom/client'
import Timeline from './Timeline'
import { LocaleProvider } from './i18n'
import '@fontsource-variable/noto-sans-sc'
import '@fontsource-variable/noto-sans-jp'
import './style.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode><LocaleProvider><Timeline /></LocaleProvider></React.StrictMode>,
)
