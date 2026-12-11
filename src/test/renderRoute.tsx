import { render } from '@testing-library/react'
import type { ReactElement } from 'react'
import { createMemoryRouter, RouterProvider } from 'react-router-dom'
import { routes } from '../routes'

/** Renders the real app routes at `path`. */
export function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] })
  return { router, ...render(<RouterProvider router={router} />) }
}

/** Renders a single component that needs router context (Link, useNavigate). */
export function renderInRouter(ui: ReactElement) {
  const router = createMemoryRouter([{ path: '*', element: ui }])
  return { router, ...render(<RouterProvider router={router} />) }
}
