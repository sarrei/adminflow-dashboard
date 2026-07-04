import Header from '../components/Header'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import SalesChart from '../components/SalesChart'
import CategoryChart from '../components/CategoryChart'
import DataTable from '../components/DataTable'
import { salesMetrics, dailySales, salesByChannel, salesRecords } from '../data/sales'

function Sales() {
  const tableColumns = [
    { key: 'invoice', label: 'Factura' },
    { key: 'customer', label: 'Cliente' },
    { key: 'payment', label: 'Método de pago' },
    { key: 'date', label: 'Fecha' },
    { key: 'status', label: 'Estado', type: 'status' },
    { key: 'total', label: 'Total' },
  ]

  return (
    <div className="dashboard-content">
      <Header
        eyebrow="Módulo de ventas"
        title="Control y análisis de ventas"
        description="Consulta ventas recientes, métricas comerciales y comportamiento mensual."
      />

      <section className="stats-grid">
        {salesMetrics.map((item) => (
          <StatCard key={item.title} {...item} />
        ))}
      </section>

      <section className="dashboard-grid dashboard-grid--charts">
        <ChartCard title="Ventas semanales" subtitle="Volumen por día">
          <SalesChart data={dailySales} xKey="day" dataKey="amount" />
        </ChartCard>
        <ChartCard title="Canales de pago" subtitle="Distribución de ventas">
          <CategoryChart data={salesByChannel} />
        </ChartCard>
      </section>

      <section className="dashboard-grid dashboard-grid--info">
        <DataTable title="Registros de ventas" subtitle="Facturas recientes" columns={tableColumns} rows={salesRecords} />
      </section>
    </div>
  )
}

export default Sales
