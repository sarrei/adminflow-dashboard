export const inventoryMetrics = [
  {
    title: 'Existencias totales',
    value: '8,420',
    change: '+5.4%',
    trend: 'up',
    icon: 'sales',
  },
  {
    title: 'Entradas del mes',
    value: '1,260',
    change: '+8.8%',
    trend: 'up',
    icon: 'orders',
  },
  {
    title: 'Salidas del mes',
    value: '980',
    change: '+6.2%',
    trend: 'up',
    icon: 'inventory',
  },
  {
    title: 'Alertas de stock',
    value: '18',
    change: '-3.4%',
    trend: 'down',
    icon: 'products',
  },
]

export const inventoryMovements = [
  {
    id: 'MOV-501',
    product: 'Laptop Pro 14',
    type: 'Entrada',
    quantity: 12,
    warehouse: 'Bodega Central',
    date: '2026-07-01',
    status: 'Aplicado',
  },
  {
    id: 'MOV-502',
    product: 'Monitor UltraWide',
    type: 'Salida',
    quantity: 4,
    warehouse: 'Sucursal Norte',
    date: '2026-07-02',
    status: 'Aplicado',
  },
  {
    id: 'MOV-503',
    product: 'Silla Ergonómica',
    type: 'Ajuste',
    quantity: 2,
    warehouse: 'Bodega Central',
    date: '2026-07-02',
    status: 'Pendiente',
  },
  {
    id: 'MOV-504',
    product: 'Teclado Mecánico',
    type: 'Salida',
    quantity: 6,
    warehouse: 'Sucursal Centro',
    date: '2026-07-03',
    status: 'Revisión',
  },
]

export const inventoryStatusData = [
  { name: 'Entrada', value: 18 },
  { name: 'Salida', value: 12 },
  { name: 'Ajuste', value: 6 },
]
