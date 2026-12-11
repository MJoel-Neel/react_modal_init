import { createContext, useContext, useState, useRef, use, act, useEffect, useCallback } from "react"
import { Modal } from "./modal"

const ModalContext = createContext({
    triggerModal: () => { }
})


export function ModalContextProvider({ children }) {
    const [isOpen, setIsOpen] = useState(false)
    const [action, setAction] = useState(() => null)
    const [message, setMessage] = useState('')

    const triggerModal = ({ message, fonction, open = false }) => {
        if (!open) {
            fonction()
            return
        }
        setIsOpen(open)
        setAction(() => fonction)
        setMessage(message)
    }
    const closeModal = () => {
        setAction(() => null)
        setIsOpen(false)
    }

    return <ModalContext.Provider value={{ triggerModal }}>
        <Modal message={message} open={isOpen} actionFunction={action} closeModal={closeModal} />
        {children}
    </ModalContext.Provider>
}

export function useModalContext() {
    return useContext(ModalContext)
}