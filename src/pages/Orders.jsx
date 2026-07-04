import Header from '../components/Header'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import CategoryChart from '../components/CategoryChart'
import DataTable from '../components/DataTable'
import { orderMetrics, orders, orderStatusData } from '../data/orders'

function Orders() {
  const tableColumns = [
    { key: 'id', label: 'Pedido' },
    { key: 'customer', label: 'Cliente' },
    { key: 'channel', label: 'Canal' },
    { key: 'date', label: 'Fecha' },
    { key: 'delivery', label: 'Entrega' },
    { key: 'status', label: 'Estado', type: 'status' },
    { key: 'total', label: 'Total' },
  ]

  return (
    <div className="dashboard-content">
      <Header
        eyebrow="Módulo de pedidos"
        title="Gestión de pedidos recientes"
        description="Visualiza pedidos, estados, clientes, fechas de entrega y seguimiento."
      />

      <section className="stats-grid">
        {orderMetrics.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--charts">
        <ChartCard title="Estados de pedido" subtitle="Seguimiento de envíos">
          <CategoryChart data={orderStatusData} />
        </ChartCard>
      </section>

      <section className="dashboard-grid dashboard-grid--info">
        <DataTable title="Lista de pedidos" subtitle="Órdenes recientes" columns={tableColumns} rows={orders} />
      </section>
    </div>
  )
}

export default Orders
