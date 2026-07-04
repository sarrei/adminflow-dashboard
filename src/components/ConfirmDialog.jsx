function ConfirmDialog({ isOpen, title, description, onConfirm, onCancel }) {
  if (!isOpen) return null
  return (
    <div className="modal-backdrop">
      <div className="product-modal">
        <header className="modal-header">
          <h3>{title}</h3>
        </header>
        <div style={{ padding: '12px 0' }}>
          <p style={{ color: 'var(--text-muted)' }}>{description}</p>
        </div>
        <div className="form-actions">
          <button className="action-button" onClick={onCancel}>
            Cancelar
          </button>
          <button className="danger-button" onClick={onConfirm}>
            Eliminar
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog
