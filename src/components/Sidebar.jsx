import {
  FiGrid,
  FiShoppingCart,
  FiPackage,
  FiBox,
  FiBarChart2,
} from 'react-icons/fi'

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: FiGrid },
  { id: 'sales', label: 'Ventas', icon: FiShoppingCart },
  { id: 'orders', label: 'Pedidos', icon: FiPackage },
  { id: 'products', label: 'Productos', icon: FiBox },
  { id: 'inventory', label: 'Inventario', icon: FiBarChart2 },
]

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-mark">AF</div>
        <div>
          <h1>AdminFlow</h1>
          <p>Dashboard Demo</p>
        </div>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon
          return (
            <button
              key={item.id}
              type="button"
              className={`sidebar-link ${activePage === item.id ? 'active' : ''}`}
              onClick={() => setActivePage(item.id)}
            >
              <Icon className="sidebar-icon" />
              <span>{item.label}</span>
            </button>
          )
        })}
      </nav>
    </aside>
  )
}

export default Sidebar
