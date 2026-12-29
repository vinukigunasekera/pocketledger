import { StrictMode } from 'react'
import type { ComponentType } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App.tsx'
import './index.css'
import { navItems } from './navigation.ts'
import ComingSoon from './pages/ComingSoon.tsx'
import NotFound from './pages/NotFound.tsx'
import Overview from './pages/Overview.tsx'
import Transactions from './pages/Transactions.tsx'

// Nav items with a real page; every other item shows ComingSoon.
const pages: Record<string, ComponentType> = {
  '/': Overview,
  '/transactions': Transactions,
}

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      ...navItems.map(({ path, label }) => {
        const Page = pages[path] ?? ComingSoon
        const route = { element: <Page />, handle: { title: label } }
        return path === '/'
          ? { index: true, ...route }
          : { path: path.slice(1), ...route }
      }),
      {
        path: '*',
        element: <NotFound />,
        handle: { title: 'Page not found' },
      },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
