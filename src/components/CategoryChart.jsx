import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from 'recharts'
import { categoriesData } from '../data/categoriesData'

const colors = ['#38bdf8', '#22c55e', '#a78bfa', '#fb923c', '#f97316', '#c084fc', '#38bdf8']

function CategoryChart({ data = categoriesData }) {
  return (
    <ResponsiveContainer width="100%" height={320}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius={70}
          outerRadius={110}
          paddingAngle={4}
          stroke="rgba(255,255,255,0.08)"
        >
          {data.map((entry, index) => (
            <Cell key={`slice-${entry.name}`} fill={colors[index % colors.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            background: '#0f172a',
            border: '1px solid rgba(255,255,255,0.12)',
            borderRadius: 12,
            color: '#f8fafc',
          }}
        />
        <Legend
          verticalAlign="bottom"
          height={36}
          iconType="circle"
          wrapperStyle={{ color: '#94a3b8' }}
        />
      </PieChart>
    </ResponsiveContainer>
  )
}

export default CategoryChart
