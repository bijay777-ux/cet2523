export default function StatCard({ icon: Icon, label, value, subtitle }) {
  return (
    <div className="bg-green-400 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
      <div className="flex items-start justify-between mb-8">
        <Icon size={24} className="text-green-700" />
      </div>
      <p className="text-sm font-semibold text-green-700 tracking-wider mb-3">{label}</p>
      <div className="flex items-baseline gap-2 mb-1">
        <h3 className="text-5xl font-bold">{value}</h3>
      </div>
      <p className="text-sm text-green-700 font-medium">{subtitle}</p>
    </div>
  )
}
