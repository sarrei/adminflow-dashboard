import { useState } from 'react'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Sales from './pages/Sales'
import Orders from './pages/Orders'
import Products from './pages/Products'
import Inventory from './pages/Inventory'

function App() {
  const [activePage, setActivePage] = useState('dashboard')

  const renderPage = () => {
    switch (activePage) {
      case 'sales':
        return <Sales />
      case 'orders':
        return <Orders />
      case 'products':
        return <Products />
      case 'inventory':
        return <Inventory />
      default:
        return <Dashboard />
    }
  }

  return (
    <div className="app-shell">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />
      <main className="main-content">{renderPage()}</main>
    </div>
  )
}

export default App
