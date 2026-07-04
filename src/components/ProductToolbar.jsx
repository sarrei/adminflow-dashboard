import { FiSearch, FiPlus } from 'react-icons/fi'

function ProductToolbar({ search, setSearch, filter, setFilter, onNew, onClear }) {
  return (
    <div className="product-toolbar">
      <div className="product-search">
        <FiSearch />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar por nombre, código o categoría..."
        />
      </div>

      <div className="product-filters">
        <select className="filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
          <option value="all">Todos</option>
          <option value="Activo">Activo</option>
          <option value="Stock bajo">Stock bajo</option>
          <option value="Agotado">Agotado</option>
        </select>

        <button type="button" className="action-button" onClick={onClear}>
          Limpiar filtros
        </button>

        <button type="button" className="primary-action" onClick={onNew}>
          <FiPlus /> Nuevo producto
        </button>
      </div>
    </div>
  )
}

export default ProductToolbar
