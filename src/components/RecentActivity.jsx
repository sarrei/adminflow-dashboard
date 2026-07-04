import {
  FiShoppingCart,
  FiTruck,
  FiBarChart2,
  FiAlertTriangle,
} from 'react-icons/fi'
import { activity } from '../data/activity'

const icons = {
  order: FiShoppingCart,
  product: FiTruck,
  report: FiBarChart2,
  warning: FiAlertTriangle,
}

function RecentActivity() {
  return (
    <section className="activity-card">
      <div className="table-header">
        <div>
          <p className="chart-card-label">Actividad reciente</p>
          <h3>Últimas acciones del sistema</h3>
        </div>
      </div>
      <div className="activity-list">
        {activity.map((item) => {
          const Icon = icons[item.type] || FiBarChart2
          return (
            <div key={item.title} className="activity-item">
              <div className="activity-icon">
                <Icon />
              </div>
              <div>
                <p className="activity-title">{item.title}</p>
                <p className="activity-description">{item.description}</p>
              </div>
              <span className="activity-time">{item.time}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}

export default RecentActivity
