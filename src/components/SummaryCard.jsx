function SummaryCard() {
  const metrics = [
    { label: 'Tasa de conversión', value: '7.8%', description: 'Nueva tasa mensual' },
    { label: 'Promedio por pedido', value: '$86.40', description: 'Valor promedio por venta' },
    { label: 'Tiempo de respuesta', value: '2.4 h', description: 'Respuesta al cliente' },
  ]

  return (
    <section className="summary-card">
      <div className="summary-card-header">
        <div>
          <p className="chart-card-label">Resumen adicional</p>
          <h3>Indicadores clave</h3>
        </div>
      </div>
      <div className="summary-grid">
        {metrics.map((metric) => (
          <div key={metric.label} className="summary-item">
            <p className="summary-label">{metric.label}</p>
            <p className="summary-value">{metric.value}</p>
            <p className="summary-description">{metric.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default SummaryCard
