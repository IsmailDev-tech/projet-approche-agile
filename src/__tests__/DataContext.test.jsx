import { useContext } from 'react'
import { renderHook, act } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { productContext, ProductProvider } from '../context/DataContext'

const setup = () => renderHook(() => useContext(productContext), { wrapper: ProductProvider })

describe('DataContext', () => {
  it('provides the initial products', () => {
    const { result } = setup()
    expect(result.current.produits).toHaveLength(5)
  })

  it('adds a product', () => {
    const { result } = setup()
    act(() => result.current.ajouterPoduits({ id: 6, nom: 'webcam', prix: 200, categorie: 'video', stock: 4 }))
    expect(result.current.produits.at(-1).nom).toBe('webcam')
  })

  it('removes a product', () => {
    const { result } = setup()
    act(() => result.current.supprimerProduit(1))
    expect(result.current.produits.map((p) => p.id)).not.toContain(1)
  })
})
