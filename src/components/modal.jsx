import { AnimatePresence, easeInOut, motion } from "framer-motion"
import { useEffect, useState } from "react"

export function Modal ({ message, open, actionFunction, closeModal }) {

    const [isOpen, setIsOpen] = useState(false)
    useEffect(() => setIsOpen(open), [open])

    const handleConfirmation = () => {
        actionFunction()
        closeModal()
    }

    if(!isOpen) return null

    return message && <div className="w-full h-screen flex items-center
    justify-center gap-4 bg-[#00000030]">
        <AnimatePresence initial={false}>
            <motion.div
            initial={{opacity: 0, y: -20}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0, y: 20}}
            transition={{duration: .4, ease: 'easeInOut' }}

            className="w-100 pt-10 text-neutral bg-neutral-content
            px-2 pb-5 rounded grid grid-cols-1 gap-10 items-center">
                <p className="font-bold w-9/10 m-auto text-center">
                { message }
                </p>

                <div className="flex justify-center gap-7 w-9/10 m-auto">
                    <button className="btn btn-neutral"
                    onClick={() => handleConfirmation() }>Confirmer</button>
                    <button className="btn btn-neutral btn-outline"
                    onClick={() => closeModal()} >Annuler</button>
                </div>
            </motion.div>

        </AnimatePresence>
    </div> 
}