import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { Modal } from './modal.jsx'

const ModalContext = createContext(null)

export function ModalContextProvider({ children }) {
  const [modal, setModal] = useState(null)
  // modal = { message, onConfirm } | null

  const triggerModal = useCallback(({ message, onConfirm }) => {
    if (typeof onConfirm !== 'function') {
      console.warn('[Modal] onConfirm doit être une fonction')
      return
    }
    setModal({ message, onConfirm })
  }, [])

  const closeModal = useCallback(() => {
    setModal(null)
  }, [])

  const confirm = useCallback(() => {
    setModal((current) => {
      if (current && typeof current.onConfirm === 'function') {
        current.onConfirm()
      }
      return null
    })
  }, [])

  const value = useMemo(
    () => ({ triggerModal, closeModal, confirm }),
    [triggerModal, closeModal, confirm],
  )

  return (
    <ModalContext.Provider value={value}>
      <AnimatePresence>
        {modal && (
          <Modal
            key="modal"
            message={modal.message}
            onConfirm={confirm}
            onClose={closeModal}
          />
        )}
      </AnimatePresence>
      {children}
    </ModalContext.Provider>
  )
}

export function useModalContext() {
  const ctx = useContext(ModalContext)
  if (!ctx) {
    throw new Error('useModalContext doit être utilisé dans ModalContextProvider')
  }
  return ctx
}