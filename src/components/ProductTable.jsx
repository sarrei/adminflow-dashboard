import { FiEdit2, FiTrash2 } from 'react-icons/fi'
import StatusBadge from './StatusBadge'

function ProductTable({ products, onEdit, onDelete }) {
  return (
    <section className="data-table-card">
      <div className="table-header">
        <div>
          <p className="chart-card-label">Productos registrados</p>
          <h3>Catálogo de productos</h3>
        </div>
      </div>

      <div className="table-scroll">
        <table className="orders-table">
          <thead>
            <tr>
              <th>Código</th>
              <th>Producto</th>
              <th>Categoría</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Estado</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '36px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No se encontraron productos con los filtros aplicados.
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.id}>
                  <td>{p.code}</td>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td>{p.price.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}</td>
                  <td>{p.stock}</td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="action-button edit" onClick={() => onEdit(p)}>
                        <FiEdit2 />
                      </button>
                      <button className="action-button delete" onClick={() => onDelete(p)}>
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default ProductTable
