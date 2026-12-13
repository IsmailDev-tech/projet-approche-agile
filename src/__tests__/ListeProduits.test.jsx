import { render, screen, fireEvent } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { ProductProvider } from '../context/DataContext'
import ListeProduits from '../components/listeProduits'

const renderListe = () => render(<ProductProvider><ListeProduits /></ProductProvider>)

describe('ListeProduits', () => {
  it('shows one delete button per product', () => {
    renderListe()
    expect(screen.getAllByRole('button', { name: 'Supprimer' })).toHaveLength(5)
  })

  it('removes a product from the list on click', () => {
    renderListe()
    fireEvent.click(screen.getAllByRole('button', { name: 'Supprimer' })[0])
    expect(screen.queryByText('souris')).not.toBeInTheDocument()
  })
})
