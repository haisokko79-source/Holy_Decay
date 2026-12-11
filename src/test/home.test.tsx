import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Collections } from '../components/home/Collections'
import { Contact } from '../components/home/Contact'
import { Hero } from '../components/home/Hero'
import { Footer } from '../components/layout/Footer'
import { collections, formatPrice, heroSlides } from '../data/collections'
import { renderInRouter } from './renderRoute'

describe('formatPrice', () => {
  it('formats whole amounts with a thousands separator', () => {
    expect(formatPrice(89)).toBe('$89')
    expect(formatPrice(1299)).toBe('$1,299')
  })
})

describe('Collections', () => {
  it('shows every collection with its price under "All"', () => {
    renderInRouter(<Collections />)
    expect(screen.getAllByRole('heading', { level: 3 })).toHaveLength(collections.length)
    expect(screen.getByText('From $1,299')).toBeInTheDocument()
  })

  it('links each card to its product page', () => {
    renderInRouter(<Collections />)
    const card = screen.getByRole('link', { name: /Urban Edge/ })
    expect(card).toHaveAttribute('href', '/product/urban-edge')
  })

  it('filters by category tab', () => {
    renderInRouter(<Collections />)
    fireEvent.click(screen.getByRole('button', { name: 'Shirt' }))
    const titles = screen.getAllByRole('heading', { level: 3 }).map((h) => h.textContent)
    const expected = collections.filter((c) => c.category === 'shirt').map((c) => c.title)
    expect(expected.length).toBeGreaterThan(0)
    expect(titles).toEqual(expected)
  })
})

describe('Hero carousel', () => {
  it('has a labelled button per slide that switches the active slide', () => {
    render(<Hero />)
    const dots = screen.getAllByRole('button', { name: /Show slide/ })
    expect(dots).toHaveLength(heroSlides.length)
    expect(dots[0]).toHaveAttribute('aria-current', 'true')

    fireEvent.click(dots[2])
    expect(dots[2]).toHaveAttribute('aria-current', 'true')
    expect(dots[0]).not.toHaveAttribute('aria-current')
  })

  it('advances on its own every 4 seconds', () => {
    vi.useFakeTimers()
    render(<Hero />)
    act(() => vi.advanceTimersByTime(4000))
    expect(screen.getAllByRole('button', { name: /Show slide/ })[1]).toHaveAttribute('aria-current', 'true')
    vi.useRealTimers()
  })
})

describe('Footer', () => {
  it('has no dead "#" links', () => {
    const { container } = render(<Footer />)
    const links = Array.from(container.querySelectorAll('a'))
    expect(links.filter((a) => a.getAttribute('href') === '#')).toHaveLength(0)
  })

  it('links shop entries to the collections section', () => {
    render(<Footer />)
    const shop = screen.getByRole('heading', { name: 'Shop' }).parentElement!
    expect(within(shop).getByRole('link', { name: 'Shirts' })).toHaveAttribute('href', '#collections')
  })
})

describe('Contact form', () => {
  it('goes sending → sent → idle and clears the form', () => {
    vi.useFakeTimers()
    render(<Contact />)
    const email = screen.getByLabelText('Email') as HTMLInputElement
    fireEvent.change(email, { target: { value: 'a@b.co' } })

    fireEvent.submit(email.form!)
    expect(screen.getByRole('button', { name: 'Sending...' })).toBeDisabled()

    act(() => vi.advanceTimersByTime(1500))
    expect(screen.getByRole('button', { name: /Message Sent/ })).toBeInTheDocument()
    expect(email.value).toBe('')

    act(() => vi.advanceTimersByTime(3000))
    expect(screen.getByRole('button', { name: 'Send Message' })).toBeEnabled()
    vi.useRealTimers()
  })
})
