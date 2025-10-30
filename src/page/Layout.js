import React from 'react'
import "./Layout.css"
import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Sidebar from '../components/Sidebar/Sidebar'

const Layout = () => {
    return (
        <div>
            <Header />
            <Footer />
            <Sidebar />
        </div>
    )
}
export default Layout
