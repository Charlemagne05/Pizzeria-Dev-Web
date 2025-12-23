import { createRoot } from 'react-dom/client'
import { useState } from 'react'
import './index.css'
import CartApp from './components/CartApp'
import Header from './components/Header'
import Contact from './components/Contact'
import Footer from './components/Footer'

function Root() {
  const [page, setPage] = useState('home')

  return (
    <>
      <Header onNavigate={setPage} />
      <div style={{ flex: 1 }}>
        {page === 'home' && <CartApp />}
        {page === 'contact' && <Contact />}
      </div>
      <Footer onNavigate={setPage} />
    </>
  )
}

createRoot(document.getElementById('root')).render(<Root />)
