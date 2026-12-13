import { render, screen, fireEvent } from '@testing-library/react'
import App from '../App'
import { describe, it, expect } from 'vitest'

describe('App', () => {
it('should render the form', () => {
    render(<App />)

    expect(screen.getByDisplayValue('Ajouter')).toBeInTheDocument()
})
})

describe('App form', () => {
it('adds a product when the form is submitted', () => {
    const { container } = render(<App />)
    const nom = container.querySelector('form input')

    fireEvent.change(nom, { target: { value: 'webcam' } })
    fireEvent.click(screen.getByDisplayValue('Ajouter'))

    expect(screen.getByText('webcam')).toBeInTheDocument()
})
})
