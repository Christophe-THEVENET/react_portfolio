import { act, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { Contact } from '@/components/sections/Contact'

let captcha

beforeEach(() => {
  vi.useFakeTimers()
  window.grecaptcha = {
    render: vi.fn((_conteneur, options) => {
      captcha = options
      return 0
    }),
    reset: vi.fn(),
    execute: vi.fn(),
  }
})

afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
  delete window.grecaptcha
})

async function envoyer(reponse) {
  vi.stubGlobal('fetch', vi.fn().mockResolvedValue(reponse))
  render(<Contact />)
  const saisir = (nom, value) =>
    fireEvent.change(screen.getByLabelText(nom), { target: { value } })
  saisir(/^Nom/, 'Camille Test')
  saisir('Email', 'camille@example.com')
  saisir('Message', 'Un message assez long pour partir.')
  fireEvent.click(screen.getByRole('button', { name: /Envoyer/ }))
  expect(fetch).not.toHaveBeenCalled()
  // Le visiteur a reconnu les images : Google rend la main, puis bien plus de temps passe que les anciennes 5 secondes
  await act(async () => captcha.callback('jeton'))
  await act(async () => vi.advanceTimersByTimeAsync(30_000))
  expect(fetch).toHaveBeenCalledOnce()
}

describe('Formulaire de contact', () => {
  it('garde la confirmation à l’écran, la montre et lui donne le focus', async () => {
    await envoyer({ ok: true })

    const confirmation = screen.getByRole('status')
    expect(confirmation.textContent).toContain('Message envoyé')
    expect(document.activeElement).toBe(confirmation)
    expect(confirmation.scrollIntoView).toHaveBeenCalled()
  })

  it('rend un formulaire vide pour écrire un autre message', async () => {
    await envoyer({ ok: true })
    fireEvent.click(screen.getByRole('button', { name: /autre message/ }))

    expect(screen.queryByRole('status')).toBeNull()
    expect(screen.getByLabelText('Message').value).toBe('')
    expect(document.activeElement).toBe(screen.getByLabelText(/^Nom/))
  })

  it('garde l’erreur à l’écran et le texte saisi quand l’envoi est refusé', async () => {
    vi.spyOn(console, 'error').mockImplementation(() => {})
    await envoyer({ ok: false, status: 400 })

    expect(screen.queryByRole('status')).toBeNull()
    expect(screen.getByText(/Une erreur est survenue/)).toBeTruthy()
    expect(screen.getByLabelText('Message').value).toContain('assez long')
  })
})
