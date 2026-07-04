function StatusBadge({ status }) {
  const statusMap = {
    Completado: { label: 'Completado', variant: 'success' },
    Pendiente: { label: 'Pendiente', variant: 'warning' },
    'En proceso': { label: 'En proceso', variant: 'info' },
    Cancelado: { label: 'Cancelado', variant: 'danger' },
    Anulado: { label: 'Anulado', variant: 'danger' },
    'En preparación': { label: 'En preparación', variant: 'info' },
    Enviado: { label: 'Enviado', variant: 'success' },
    Retrasado: { label: 'Retrasado', variant: 'danger' },
    Activo: { label: 'Activo', variant: 'success' },
    'Stock bajo': { label: 'Stock bajo', variant: 'warning' },
    Agotado: { label: 'Agotado', variant: 'danger' },
    Borrador: { label: 'Borrador', variant: 'default' },
    Aplicado: { label: 'Aplicado', variant: 'success' },
    Revisión: { label: 'Revisión', variant: 'info' },
  }
  const item = statusMap[status] || { label: status, variant: 'default' }
  return <span className={`status-badge ${item.variant}`}>{item.label}</span>
}

export default StatusBadge
