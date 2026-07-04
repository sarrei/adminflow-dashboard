import { FiBell, FiSearch } from 'react-icons/fi'

function Header({
  eyebrow = 'Panel Administrativo',
  title = 'Resumen general de ventas, pedidos e inventario',
  description = 'Vista general del rendimiento operativo del negocio.',
}) {
  return (
    <header className="dashboard-header">
      <div>
        <p className="dashboard-label">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="dashboard-description">{description}</p>
      </div>

      <div className="header-actions">
        <label className="search-box">
          <FiSearch />
          <input
            type="text"
            placeholder="Buscar reportes, productos o pedidos"
            aria-label="Buscar"
          />
        </label>

        <button type="button" className="icon-button">
          <FiBell />
        </button>

        <div className="user-card">
          <div className="user-avatar">AG</div>
          <div>
            <p className="user-name">Alejandra García</p>
            <p className="user-role">Full Stack Developer</p>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
