import { useEffect, useState } from 'react'
import Button from './Button.jsx'

export default function InstallPwaButton() {
  const [installPrompt, setInstallPrompt] = useState(null)

  useEffect(() => {
    function handleBeforeInstallPrompt(event) {
      event.preventDefault()
      setInstallPrompt(event)
    }

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt)
  }, [])

  async function handleInstall() {
    if (!installPrompt) return
    installPrompt.prompt()
    await installPrompt.userChoice
    setInstallPrompt(null)
  }

  if (!installPrompt) return null

  return (
    <Button variant="secondary" onClick={handleInstall}>
      Instalar LVOGS
    </Button>
  )
}
