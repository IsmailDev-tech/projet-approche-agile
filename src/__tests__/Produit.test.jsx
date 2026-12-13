import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import { productContext } from '../context/DataContext'
import Produit from '../components/Produits'

const renderProduit = (supprimerProduit = vi.fn()) =>
  render(
    <productContext.Provider value={{ supprimerProduit }}>
      <Produit id={7} nom="casque" prix={150} categorie="audio" stock={9} />
    </productContext.Provider>,
  )

describe('Produit', () => {
  it('shows the product details', () => {
    renderProduit()
    expect(screen.getByText('casque')).toBeInTheDocument()
    expect(screen.getByText(/150/)).toBeInTheDocument()
    expect(screen.getByText(/audio/)).toBeInTheDocument()
  })

  it('calls supprimerProduit with its id', () => {
    const supprimer = vi.fn()
    renderProduit(supprimer)
    fireEvent.click(screen.getByRole('button', { name: 'Supprimer' }))
    expect(supprimer).toHaveBeenCalledWith(7)
  })
})
