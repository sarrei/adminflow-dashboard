import Header from '../components/Header'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import CategoryChart from '../components/CategoryChart'
import DataTable from '../components/DataTable'
import { inventoryMetrics, inventoryMovements, inventoryStatusData } from '../data/inventory'

function Inventory() {
  const tableColumns = [
    { key: 'id', label: 'Movimiento' },
    { key: 'product', label: 'Producto' },
    { key: 'type', label: 'Tipo' },
    { key: 'quantity', label: 'Cantidad' },
    { key: 'warehouse', label: 'Bodega' },
    { key: 'date', label: 'Fecha' },
    { key: 'status', label: 'Estado', type: 'status' },
  ]

  return (
    <div className="dashboard-content">
      <Header
        eyebrow="Módulo de inventario"
        title="Control de existencias y movimientos"
        description="Visualiza stock, entradas, salidas, alertas y movimientos recientes de inventario."
      />

      <section className="stats-grid">
        {inventoryMetrics.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--charts">
        <ChartCard title="Movimientos de inventario" subtitle="Entradas vs salidas">
          <CategoryChart data={inventoryStatusData} />
        </ChartCard>
      </section>

      <section className="dashboard-grid dashboard-grid--info">
        <DataTable title="Movimientos recientes" subtitle="Registro de stock" columns={tableColumns} rows={inventoryMovements} />
      </section>
    </div>
  )
}

export default Inventory
