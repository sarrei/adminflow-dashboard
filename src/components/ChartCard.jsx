function ChartCard({ title, subtitle, children }) {
  return (
    <section className="chart-card">
      <div className="chart-card-header">
        <div>
          <p className="chart-card-label">{subtitle}</p>
          <h3>{title}</h3>
        </div>
      </div>
      <div className="chart-card-body">{children}</div>
    </section>
  )
}

export default ChartCard
