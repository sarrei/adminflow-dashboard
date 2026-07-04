export const orderMetrics = [
  {
    title: 'Pedidos nuevos',
    value: '36',
    change: '+11.2%',
    trend: 'up',
    icon: 'orders',
  },
  {
    title: 'En preparación',
    value: '18',
    change: '+4.5%',
    trend: 'up',
    icon: 'inventory',
  },
  {
    title: 'Enviados',
    value: '42',
    change: '+7.9%',
    trend: 'up',
    icon: 'sales',
  },
  {
    title: 'Retrasados',
    value: '5',
    change: '-1.8%',
    trend: 'down',
    icon: 'products',
  },
]

export const orders = [
  {
    id: '#ORD-2041',
    customer: 'Daniela Torres',
    channel: 'Tienda online',
    date: '2026-07-01',
    delivery: '2026-07-04',
    status: 'En preparación',
    total: '$145.00',
  },
  {
    id: '#ORD-2042',
    customer: 'Jorge Castillo',
    channel: 'WhatsApp',
    date: '2026-07-02',
    delivery: '2026-07-05',
    status: 'Enviado',
    total: '$280.00',
  },
  {
    id: '#ORD-2043',
    customer: 'Camila Reyes',
    channel: 'Sucursal',
    date: '2026-07-02',
    delivery: '2026-07-06',
    status: 'Pendiente',
    total: '$75.00',
  },
  {
    id: '#ORD-2044',
    customer: 'Fernando Gil',
    channel: 'Tienda online',
    date: '2026-07-03',
    delivery: '2026-07-07',
    status: 'Retrasado',
    total: '$390.00',
  },
]

export const orderStatusData = [
  { name: 'En preparación', value: 18 },
  { name: 'Enviado', value: 42 },
  { name: 'Pendiente', value: 10 },
  { name: 'Retrasado', value: 5 },
]
