import { useEffect } from 'react'

export function useConsoleEasterEgg() {
  useEffect(() => {
    const styles = {
      header: 'color: #3b82f6; font-size: 20px; font-weight: bold; font-family: monospace;',
      sub: 'color: #10b981; font-size: 12px; font-family: monospace;',
      text: 'color: #94a3b8; font-size: 11px; font-family: monospace;',
      highlight: 'color: #8b5cf6; font-size: 11px; font-family: monospace; font-weight: bold;',
    }

    console.log('%c\n ██████╗ ██╗      ', styles.header)
    console.log('%c ██╔══██╗██║      ', styles.header)
    console.log('%c ██║  ██║██║      ', styles.header)
    console.log('%c ██║  ██║██║      ', styles.header)
    console.log('%c ██████╔╝███████╗ ', styles.header)
    console.log('%c ╚═════╝ ╚══════╝ \n', styles.header)
    console.log('%cDavid López — Senior Software Engineer', styles.sub)
    console.log('%c9+ years building financial systems', styles.sub)
    console.log('%c─────────────────────────────────────', styles.text)
    console.log('%cHey! You opened the console. 🔍', styles.text)
    console.log('%cYou\'re probably a developer too.', styles.text)
    console.log('%c', '')
    console.log('%cTry pressing ⌘⇧K (or Ctrl+Shift+K)', styles.highlight)
    console.log('%cfor a hidden terminal Easter egg. 🖥️', styles.highlight)
    console.log('%c', '')
    console.log('%cLet\'s build something together:', styles.text)
    console.log('%cdavidslt21@gmail.com', styles.sub)
    console.log('%c─────────────────────────────────────\n', styles.text)
  }, [])
}
