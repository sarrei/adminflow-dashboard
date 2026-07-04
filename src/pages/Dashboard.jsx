import Header from '../components/Header'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import SalesChart from '../components/SalesChart'
import CategoryChart from '../components/CategoryChart'
import DataTable from '../components/DataTable'
import RecentActivity from '../components/RecentActivity'
import SummaryCard from '../components/SummaryCard'
import { stats } from '../data/stats'
import { recentOrders } from '../data/recentOrders'

function Dashboard() {
  const tableColumns = [
    { key: 'id', label: 'Pedido' },
    { key: 'customer', label: 'Cliente' },
    { key: 'product', label: 'Producto' },
    { key: 'date', label: 'Fecha' },
    { key: 'status', label: 'Estado', type: 'status' },
    { key: 'total', label: 'Total' },
  ]

  return (
    <div className="dashboard-content">
      <Header
        eyebrow="Panel administrativo"
        title="Resumen general de ventas, pedidos e inventario"
        description="Vista general del rendimiento operativo del negocio."
      />

      <section className="stats-grid">
        {stats.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--charts">
        <ChartCard title="Ventas mensuales" subtitle="Rendimiento del semestre">
          <SalesChart />
        </ChartCard>
        <ChartCard title="Distribución por categoría" subtitle="Productos más populares">
          <CategoryChart />
        </ChartCard>
      </section>

      <section className="dashboard-grid dashboard-grid--info">
        <DataTable title="Pedidos recientes" subtitle="Actividad de ventas" columns={tableColumns} rows={recentOrders} />
        <RecentActivity />
      </section>

      <SummaryCard />
    </div>
  )
}

export default Dashboard
