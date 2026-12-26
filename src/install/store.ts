import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { useMediaQuery } from '../ui/useMediaQuery'
import { detectPlatform } from './platform'

/** Chrome, Edge, and Samsung Internet's own install prompt (not in TypeScript's types). */
interface InstallPromptEvent extends Event {
  prompt: () => Promise<unknown>
}

interface InstallState {
  guideOpen: boolean
  /** The browser's install prompt, once it offers one. Works only once. */
  prompt: InstallPromptEvent | null
  /** The start screen's invitation was closed. Settings still has the guide. */
  dismissed: boolean
  /** Installed from this browser, so don't offer it in the browser either. */
  installed: boolean
  setGuideOpen: (open: boolean) => void
  dismiss: () => void
  /** Shows the browser's own prompt if there is one, or else the steps. */
  install: () => void
}

export const platform = detectPlatform()

/** Dismissed and installed are persisted, under "kiano-install". */
export const useInstall = create<InstallState>()(
  persist(
    (set, get) => ({
      guideOpen: false,
      prompt: null,
      dismissed: false,
      installed: false,

      setGuideOpen: (guideOpen) => set({ guideOpen }),
      dismiss: () => set({ dismissed: true }),
      install: () => {
        const { prompt } = get()
        if (!prompt) return set({ guideOpen: true })
        set({ prompt: null })
        prompt.prompt().catch(() => set({ guideOpen: true }))
      },
    }),
    {
      name: 'kiano-install',
      version: 1,
      partialize: ({ dismissed, installed }) => ({ dismissed, installed }),
    },
  ),
)

/** Call before the first render: browsers can offer their prompt early, and only once. */
export function listenForInstall() {
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault()
    // Only offered while it isn't installed, so this also notices an uninstall.
    useInstall.setState({ prompt: e as InstallPromptEvent, installed: false })
  })
  window.addEventListener('appinstalled', () => {
    useInstall.setState({ prompt: null, installed: true, guideOpen: false })
  })
}

/**
 * Whether to offer installing at all: not when running as an installed app, or when
 * this browser saw it being installed.
 */
export function useCanInstall() {
  // Follows along if the tab turns into an app window (Chrome does that on computers).
  const standalone = useMediaQuery(
    '(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)',
  )
  const installed = useInstall((s) => s.installed)
  // iPhone and iPad's older way of saying the same.
  const iosStandalone = 'standalone' in navigator && navigator.standalone === true
  return !standalone && !iosStandalone && !installed
}
