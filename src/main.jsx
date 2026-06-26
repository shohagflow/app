import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from './components/common/Header.jsx'
import Footer from './components/common/Footer.jsx'
import Home from './components/page/Home.jsx'
import ProductDetails from './components/page/ProductDetails.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Header />
    <Home />
    <ProductDetails />
    <Footer />
  </StrictMode>,
)
