import React from 'react'
import Header from '../Header'
import { Outlet } from 'react-router-dom'

const MainLayout = () => {
  return (
    <div className="flex">
  <Header />
  <main className="flex-1">
    <Outlet />
  </main>
</div>

  )
}

export default MainLayout