import {
  FiTrendingUp,
  FiTrendingDown,
  FiDollarSign,
  FiPackage,
  FiBox,
  FiLayers,
} from 'react-icons/fi'

const icons = {
  sales: FiDollarSign,
  orders: FiPackage,
  products: FiBox,
  inventory: FiLayers,
}

function StatCard({ title, value, change, trend, icon }) {
  const Icon = icons[icon] || FiDollarSign
  return (
    <article className="stat-card">
      <div className="stat-card-top">
        <span className="stat-icon">
          <Icon />
        </span>
        <span className={`stat-trend ${trend === 'up' ? 'positive' : 'negative'}`}>
          {trend === 'up' ? <FiTrendingUp /> : <FiTrendingDown />}
          {change}
        </span>
      </div>
      <h3>{title}</h3>
      <p className="stat-value">{value}</p>
    </article>
  )
}

export default StatCard
