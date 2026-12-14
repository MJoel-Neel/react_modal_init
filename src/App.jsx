import { useEffect, useState } from 'react'
import './App.css'
import { useModalContext } from './components/modalContextProvider.jsx'

function useTheme() {
  const [theme, setTheme] = useState(() => {
    if (typeof window === 'undefined') return 'sobre'
    const saved = localStorage.getItem('theme')
    if (saved === 'sobre' || saved === 'sobre-dark') return saved
    return window.matchMedia('(prefers-color-scheme: dark)').matches
      ? 'sobre-dark'
      : 'sobre'
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  const toggle = () => setTheme((t) => (t === 'sobre' ? 'sobre-dark' : 'sobre'))
  return { theme, toggle }
}

function App() {
  const [count, setCount] = useState(0)
  const { triggerModal } = useModalContext()
  const { theme, toggle } = useTheme()

  const increment = () => setCount((v) => v + 1)
  const decrement = () => setCount((v) => (v > 0 ? v - 1 : v))

  const resetCount = () => setCount(0)

  return (
    <main className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-10 gap-8">
      <header className="w-full max-w-md flex items-center justify-between">
        <h1 className="text-lg font-semibold">Démo React Modal</h1>
        <button
          type="button"
          className="btn btn-sm btn-ghost"
          onClick={toggle}
          aria-label="Basculer le thème clair/sombre"
        >
          {theme === 'sobre' ? '🌙' : '☀️'}
        </button>
      </header>

      <section className="w-full max-w-md rounded-xl bg-base-100 shadow-sm border border-base-300 p-6 flex flex-col items-center gap-4">
        <p className="text-sm text-base-content/60">Compteur</p>
        <p className="text-3xl font-semibold tabular-nums">{count}</p>
        <div className="flex gap-3">
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              triggerModal({
                message: 'Confirmez-vous l’incrémentation ?',
                onConfirm: increment,
              })
            }
          >
            Incrémenter
          </button>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() =>
              triggerModal({
                message: 'Confirmez-vous la décrémentation ?',
                onConfirm: decrement,
              })
            }
          >
            Décrémenter
          </button>
        </div>
        <button
          type="button"
          className="text-sm text-base-content/60 underline underline-offset-4 hover:text-base-content"
          onClick={() =>
            triggerModal({
              message: 'Réinitialiser le compteur à zéro ?',
              onConfirm: resetCount,
            })
          }
        >
          Réinitialiser
        </button>
      </section>

      <section className="w-full max-w-md text-sm text-base-content/70 leading-relaxed">
        <h2 className="font-medium text-base-content mb-2">Comment ça marche</h2>
        <p>
          Les boutons appellent <code className="kbd kbd-xs">triggerModal({'{ message, onConfirm }'})</code>.
          La modal demande confirmation, puis exécute <code className="kbd kbd-xs">onConfirm</code>.
        </p>
      </section>
    </main>
  )
}

export default App