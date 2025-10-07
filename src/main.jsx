import React from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import App from './routes/App.jsx'
import Post from './routes/Post.jsx'

const router = createBrowserRouter([
  { path: '/', element: <App /> },
  { path: '/post/:slug', element: <Post /> },
])

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
)
