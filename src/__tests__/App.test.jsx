import { render, screen } from '@testing-library/react'
import App from './App'
import { describe, it, expect } from 'vitest'

describe('App', () => {
it('should render the form', () => {
    render(<App />)

    expect(screen.getByDisplayValue('Ajouter')).toBeInTheDocument()
})
})