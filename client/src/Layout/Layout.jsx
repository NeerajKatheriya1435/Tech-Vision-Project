import React from 'react'
import Footer from './Footer'
import Header from './Header'
import "../css/header.css"

const Layout = ({children}) => {
  return (
    <div>
        <Header/>
          <main className="mainLayout">
              {children}
          </main>
        <Footer/>
    </div>
  )
}

export default Layout