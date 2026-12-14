import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ModalContextProvider, useModalContext } from './modalContextProvider.jsx'

function Trigger({ message, onConfirm }) {
  const { triggerModal } = useModalContext()
  return (
    <button onClick={() => triggerModal({ message, onConfirm })}>
      Ouvrir
    </button>
  )
}

describe('Modal', () => {
  it('ouvre la modal puis confirme l’action', async () => {
    const onConfirm = vi.fn()
    const user = userEvent.setup()
    render(
      <ModalContextProvider>
        <Trigger message="Confirmer ?" onConfirm={onConfirm} />
      </ModalContextProvider>,
    )

    await user.click(screen.getByRole('button', { name: /ouvrir/i }))
    expect(screen.getByRole('dialog')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: /confirmer/i }))
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })

  it('ferme via Échap sans exécuter l’action', async () => {
    const onConfirm = vi.fn()
    const user = userEvent.setup()
    render(
      <ModalContextProvider>
        <Trigger message="Confirmer ?" onConfirm={onConfirm} />
      </ModalContextProvider>,
    )

    await user.click(screen.getByRole('button', { name: /ouvrir/i }))
    await user.keyboard('{Escape}')
    expect(onConfirm).not.toHaveBeenCalled()
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  })
})