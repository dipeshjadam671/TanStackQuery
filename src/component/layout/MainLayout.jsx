import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../../Page/Header'
import Footer from '../../Page/Footer'

function MainLayout() {
  return (
    <div>
      <Header/>
      <Outlet/>
      <Footer/>
    </div>
  )
}

export default MainLayout