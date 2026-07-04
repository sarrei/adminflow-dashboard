import StatusBadge from './StatusBadge'

function DataTable({ title, subtitle, columns, rows }) {
  return (
    <section className="data-table-card">
      <div className="table-header">
        <div>
          <p className="chart-card-label">{subtitle}</p>
          <h3>{title}</h3>
        </div>
      </div>
      <div className="table-scroll">
        <table className="orders-table">
          <thead>
            <tr>
              {columns.map((column) => (
                <th key={column.key}>{column.label}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr key={row[columns[0].key] ?? index}>
                {columns.map((column) => (
                  <td key={column.key}>
                    {column.type === 'status' ? (
                      <StatusBadge status={row[column.key]} />
                    ) : (
                      row[column.key]
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default DataTable
