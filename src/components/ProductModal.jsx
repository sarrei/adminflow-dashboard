import { useEffect, useState } from 'react'
import { FiX } from 'react-icons/fi'

function ProductModal({ isOpen, onClose, onSave, initialData }) {
  const [form, setForm] = useState({
    id: null,
    code: '',
    name: '',
    category: 'Tecnología',
    price: '',
    stock: '',
    status: 'Activo',
  })
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (initialData) {
      setForm({ ...initialData })
    } else {
      setForm({ id: null, code: '', name: '', category: 'Tecnología', price: '', stock: '', status: 'Activo' })
    }
    setErrors({})
  }, [initialData, isOpen])

  if (!isOpen) return null

  const validate = () => {
    const e = {}
    if (!form.code) e.code = 'Código es obligatorio'
    if (!form.name) e.name = 'Nombre es obligatorio'
    if (!form.category) e.category = 'Categoría es obligatoria'
    if (form.price === '' || Number(form.price) < 0) e.price = 'Precio debe ser >= 0'
    if (form.stock === '' || Number(form.stock) < 0) e.stock = 'Stock debe ser >= 0'
    if (!form.status) e.status = 'Estado es obligatorio'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (key, value) => setForm((s) => ({ ...s, [key]: value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const payload = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    }
    onSave(payload)
  }

  return (
    <div className="modal-backdrop">
      <div className="product-modal">
        <header className="modal-header">
          <h3>{form.id ? 'Editar producto' : 'Nuevo producto'}</h3>
          <button className="icon-button" onClick={onClose} aria-label="Cerrar">
            <FiX />
          </button>
        </header>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Código</label>
            <input value={form.code} onChange={(e) => handleChange('code', e.target.value)} />
            {errors.code && <small className="field-error">{errors.code}</small>}
          </div>

          <div className="form-group">
            <label>Nombre del producto</label>
            <input value={form.name} onChange={(e) => handleChange('name', e.target.value)} />
            {errors.name && <small className="field-error">{errors.name}</small>}
          </div>

          <div className="form-group">
            <label>Categoría</label>
            <select value={form.category} onChange={(e) => handleChange('category', e.target.value)}>
              <option>Tecnología</option>
              <option>Oficina</option>
              <option>Accesorios</option>
              <option>Hogar</option>
              <option>Especial</option>
            </select>
            {errors.category && <small className="field-error">{errors.category}</small>}
          </div>

          <div className="form-group">
            <label>Precio</label>
            <input type="number" step="0.01" value={form.price} onChange={(e) => handleChange('price', e.target.value)} />
            {errors.price && <small className="field-error">{errors.price}</small>}
          </div>

          <div className="form-group">
            <label>Stock</label>
            <input type="number" value={form.stock} onChange={(e) => handleChange('stock', e.target.value)} />
            {errors.stock && <small className="field-error">{errors.stock}</small>}
          </div>

          <div className="form-group">
            <label>Estado</label>
            <select value={form.status} onChange={(e) => handleChange('status', e.target.value)}>
              <option>Activo</option>
              <option>Stock bajo</option>
              <option>Agotado</option>
            </select>
            {errors.status && <small className="field-error">{errors.status}</small>}
          </div>

          <div className="form-actions">
            <button type="button" className="action-button" onClick={onClose}>
              Cancelar
            </button>
            <button type="submit" className="primary-action">
              {form.id ? 'Guardar cambios' : 'Guardar producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default ProductModal
