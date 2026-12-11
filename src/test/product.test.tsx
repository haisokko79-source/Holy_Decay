import { fireEvent, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { getCollection } from '../data/collections'
import { renderRoute } from './renderRoute'

const product = getCollection('urban-edge')!
const activeImage = () => document.querySelector('.gallery-image.active')!.getAttribute('src')
const thumbs = () => screen.getAllByRole('button', { name: /Show photo/ })

describe('Product page', () => {
  it('shows the product name, price and every photo', () => {
    renderRoute('/product/urban-edge')
    expect(screen.getByRole('heading', { level: 1, name: product.title })).toBeInTheDocument()
    expect(screen.getByText('From $299')).toBeInTheDocument()
    expect(thumbs()).toHaveLength(product.images.length)
    expect(activeImage()).toBe(`/images/${product.images[0]}`)
    expect(screen.getByText(`1 / ${product.images.length}`)).toBeInTheDocument()
  })

  it('switches photo from a thumbnail', () => {
    renderRoute('/product/urban-edge')
    fireEvent.click(thumbs()[2])
    expect(activeImage()).toBe(`/images/${product.images[2]}`)
    expect(thumbs()[2]).toHaveAttribute('aria-current', 'true')
  })

  it('wraps around with the arrows', () => {
    renderRoute('/product/urban-edge')
    fireEvent.click(screen.getByRole('button', { name: 'Previous photo' }))
    expect(activeImage()).toBe(`/images/${product.images.at(-1)}`)
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }))
    expect(activeImage()).toBe(`/images/${product.images[0]}`)
  })

  it('moves with the keyboard arrow keys', () => {
    renderRoute('/product/urban-edge')
    const gallery = screen.getByRole('region', { name: /photos/ })
    fireEvent.keyDown(gallery, { key: 'ArrowRight' })
    expect(activeImage()).toBe(`/images/${product.images[1]}`)
    fireEvent.keyDown(gallery, { key: 'ArrowLeft' })
    expect(activeImage()).toBe(`/images/${product.images[0]}`)
  })

  it('suggests other products from the same category', () => {
    renderRoute('/product/urban-edge')
    const related = screen.getByRole('region', { name: 'You may also like' })
    expect(related.querySelectorAll('a.collection-card').length).toBeGreaterThan(0)
    expect(related.querySelector('a[href="/product/urban-edge"]')).toBeNull()
  })

  it('shows a not-found page for an unknown product', () => {
    renderRoute('/product/does-not-exist')
    expect(screen.getByRole('heading', { name: /doesn't exist/ })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Browse Collections' })).toHaveAttribute('href', '/#collections')
  })

  it('opens a product when its card is clicked on the home page', async () => {
    const { router } = renderRoute('/')
    fireEvent.click(screen.getAllByRole('link', { name: /Neo Classic/ })[0])
    expect(await screen.findByRole('heading', { level: 1, name: 'Neo Classic' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/product/neo-classic')
  })
})
