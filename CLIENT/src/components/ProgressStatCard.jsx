export default function ProgressStatCard({ icon: Icon, value, label, bgColor, iconColor, unit }) {
  return (
    <div className={`${bgColor} rounded-xl p-8 border border-gray-200`}>
      <div className="flex items-start justify-between mb-8">
        <Icon size={24} className={iconColor} />
      </div>
      <div>
        <p className="text-4xl font-bold text-gray-900 mb-2">
          {value}<span className="text-2xl text-gray-600 ml-1">{unit}</span>
        </p>
        <p className="text-sm text-gray-600 font-medium">{label}</p>
      </div>
    </div>
  )
}
