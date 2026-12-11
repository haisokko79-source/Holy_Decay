import type { RouteObject } from 'react-router-dom'
import App from './App'
import { HomePage } from './pages/HomePage'
import { NotFound, ProductPage } from './pages/ProductPage'

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'product/:id', element: <ProductPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]
