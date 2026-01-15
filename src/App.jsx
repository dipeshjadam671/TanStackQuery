import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import OldFetch from './Page/OldFetch'
import NewFetch from './Page/NewFetch'
import Home from './Page/Home'
import MainLayout from './component/layout/MainLayout'
function App() {
    const router = createBrowserRouter([
        {
            path:'/',
            element:<MainLayout/>,
            children:[
                {
                    path:'/',
                    element:<Home/>
                },
                {
                    path:'/old',
                    element:<OldFetch/>
                },
                {
                    path:'/new',
                    element:<NewFetch/>
                }
                
            ]
        }
    ])
    const queryClient = new QueryClient()
  return (
    <QueryClientProvider client={queryClient}>
    <RouterProvider router={router}></RouterProvider>
    </QueryClientProvider>
  )
}

export default App