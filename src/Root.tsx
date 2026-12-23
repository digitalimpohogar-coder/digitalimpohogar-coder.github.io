import { AnimatePresence } from 'motion/react'
import { useState } from 'react'
import App from './App.tsx'
import { Splash } from './components/layout/Splash.tsx'
import { setLanguage, type Lang } from './i18n'

/** Primero la pantalla de idioma; al elegir, se muestra el sitio en ese idioma */
export function Root() {
  const [ready, setReady] = useState(false)

  const choose = (lang: Lang) => {
    setLanguage(lang)
    // Siempre empieza en la primera página
    history.replaceState(null, '', location.pathname + location.search)
    setReady(true)
  }

  return (
    <>
      {ready && <App />}
      <AnimatePresence>{!ready && <Splash key="splash" onChoose={choose} />}</AnimatePresence>
    </>
  )
}