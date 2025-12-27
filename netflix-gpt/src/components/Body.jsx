import React from 'react'
import Login from './Login'
import Header from './Header'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Browser from './Browser'

const Body = () => {

 const approute = createBrowserRouter([
    {
        path: "/",
        element:<Login/>
    },
    {
        path: "/browse",
        element:<Browser/>
    },
    {
        path: "/",
        element:<Login/>
    },


 ])


  return (
    <>
    <RouterProvider router={approute}/>
    
</>
  )
}

export default Body