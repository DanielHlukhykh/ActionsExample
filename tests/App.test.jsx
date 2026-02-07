import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import App from '../src/App'
import { describe, it, expect } from 'vitest'

describe('App', () => {
  it('renders the App component', () => {
    render(<App />)

    const txt = screen.getByText('Vite + React')
    expect(txt).toBeInTheDocument()
    
    screen.debug(); // prints out the jsx in the App component unto the command line
  })
})

it('renders App component', () => {
  render(<App />);
  expect(screen.getByText(/vite/i)).toBeInTheDocument();
});