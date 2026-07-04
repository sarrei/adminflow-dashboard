export const salesMetrics = [
  {
    title: 'Ventas hoy',
    value: '$1,280',
    change: '+6.4%',
    trend: 'up',
    icon: 'sales',
  },
  {
    title: 'Ventas semanales',
    value: '$7,940',
    change: '+9.8%',
    trend: 'up',
    icon: 'orders',
  },
  {
    title: 'Ticket promedio',
    value: '$86.40',
    change: '+3.1%',
    trend: 'up',
    icon: 'products',
  },
  {
    title: 'Devoluciones',
    value: '12',
    change: '-2.7%',
    trend: 'down',
    icon: 'inventory',
  },
]

export const dailySales = [
  { day: 'Lun', amount: 1120 },
  { day: 'Mar', amount: 1560 },
  { day: 'Mié', amount: 1340 },
  { day: 'Jue', amount: 1770 },
  { day: 'Vie', amount: 1630 },
  { day: 'Sáb', amount: 1520 },
  { day: 'Dom', amount: 1890 },
]

export const salesByChannel = [
  { name: 'Tarjeta', value: 45 },
  { name: 'Transferencia', value: 25 },
  { name: 'Efectivo', value: 18 },
  { name: 'PayPal', value: 12 },
]

export const salesRecords = [
  {
    invoice: 'FAC-00124',
    customer: 'María López',
    payment: 'Tarjeta',
    date: '2026-07-01',
    status: 'Completado',
    total: '$320.00',
  },
  {
    invoice: 'FAC-00125',
    customer: 'Carlos Méndez',
    payment: 'Transferencia',
    date: '2026-07-02',
    status: 'Completado',
    total: '$185.50',
  },
  {
    invoice: 'FAC-00126',
    customer: 'Andrea Ruiz',
    payment: 'Efectivo',
    date: '2026-07-02',
    status: 'Pendiente',
    total: '$95.00',
  },
  {
    invoice: 'FAC-00127',
    customer: 'Luis Herrera',
    payment: 'Tarjeta',
    date: '2026-07-03',
    status: 'Anulado',
    total: '$210.00',
  },
]
