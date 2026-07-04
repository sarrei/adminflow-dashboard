import { useMemo, useState } from 'react'
import Header from '../components/Header'
import StatCard from '../components/StatCard'
import ProductToolbar from '../components/ProductToolbar'
import ProductTable from '../components/ProductTable'
import ProductModal from '../components/ProductModal'
import ConfirmDialog from '../components/ConfirmDialog'
import { initialProducts } from '../data/products'

function Products() {
  const [products, setProducts] = useState(initialProducts)
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [toDelete, setToDelete] = useState(null)

  const productsFiltered = useMemo(() => {
    const q = search.trim().toLowerCase()
    return products.filter((p) => {
      if (filter !== 'all' && p.status !== filter) return false
      if (!q) return true
      return (
        p.code.toLowerCase().includes(q) ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      )
    })
  }, [products, search, filter])

  const metrics = useMemo(() => {
    const active = products.filter((p) => p.status === 'Activo').length
    const low = products.filter((p) => p.status === 'Stock bajo').length
    const out = products.filter((p) => p.status === 'Agotado').length
    const inventoryValue = products.reduce((s, p) => s + p.price * p.stock, 0)
    return { active, low, out, inventoryValue }
  }, [products])

  const handleNew = () => {
    setEditingProduct(null)
    setIsModalOpen(true)
  }

  const handleSave = (payload) => {
    if (payload.id) {
      setProducts((prev) => prev.map((p) => (p.id === payload.id ? payload : p)))
    } else {
      const nextId = Math.max(0, ...products.map((p) => p.id)) + 1
      setProducts((prev) => [{ ...payload, id: nextId }, ...prev])
    }
    setIsModalOpen(false)
    setEditingProduct(null)
  }

  const handleEdit = (p) => {
    setEditingProduct(p)
    setIsModalOpen(true)
  }

  const handleDeleteRequest = (p) => {
    setToDelete(p)
    setConfirmOpen(true)
  }

  const handleConfirmDelete = () => {
    if (toDelete) setProducts((prev) => prev.filter((x) => x.id !== toDelete.id))
    setConfirmOpen(false)
    setToDelete(null)
  }

  const handleClear = () => {
    setSearch('')
    setFilter('all')
  }

  return (
    <div className="dashboard-content">
      <Header
        eyebrow="Módulo de productos"
        title="Gestión de productos"
        description="Administra productos, categorías, precios, stock y estado desde un CRUD interactivo de demostración."
      />

      <section className="stats-grid">
        <StatCard title="Productos activos" value={`${metrics.active}`} change="" trend="up" icon="products" />
        <StatCard title="Stock bajo" value={`${metrics.low}`} change="" trend={metrics.low > 0 ? 'down' : 'up'} icon="inventory" />
        <StatCard title="Agotados" value={`${metrics.out}`} change="" trend={metrics.out > 0 ? 'down' : 'up'} icon="products" />
        <StatCard title="Valor inventario" value={metrics.inventoryValue.toLocaleString('en-US', { style: 'currency', currency: 'USD' })} change="" trend="up" icon="sales" />
      </section>

      <div className="crud-panel">
        <div className="crud-header">
          <div>
            <p className="chart-card-label">Productos registrados</p>
            <h3>Gestiona el catálogo de productos demo.</h3>
          </div>
        </div>

        <div className="crud-actions">
          <ProductToolbar search={search} setSearch={setSearch} filter={filter} setFilter={setFilter} onNew={handleNew} onClear={handleClear} />
        </div>

        <div style={{ marginTop: 16 }}>
          <ProductTable products={productsFiltered} onEdit={handleEdit} onDelete={handleDeleteRequest} />
        </div>
      </div>

      <ProductModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} initialData={editingProduct} />
      <ConfirmDialog isOpen={confirmOpen} title="¿Eliminar producto?" description="Esta acción quitará el producto del catálogo demo." onConfirm={handleConfirmDelete} onCancel={() => setConfirmOpen(false)} />
    </div>
  )
}

export default Products
