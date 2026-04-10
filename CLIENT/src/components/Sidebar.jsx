import { LayoutGrid, Dumbbell, BarChart3, User, Zap, TrendingUp } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

export default function Sidebar() {
  const location = useLocation()
  
  const navItems = [
    { path: '/', label: 'Dashboard', icon: LayoutGrid },
    { path: '/exercises', label: 'Exercises', icon: Zap },
    { path: '/workouts', label: 'Workouts', icon: Dumbbell },
    { path: '/progress', label: 'Progress', icon: TrendingUp },
  ]

  return (
    <aside className="w-48 bg-white border-r border-gray-200 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-8">
        <h1 className="text-2xl font-bold text-gray-900">
          <span className="text-green-600">Fit</span>Log
        </h1>
        <p className="text-xs text-gray-500 font-semibold tracking-wider mt-1">ELITE PERFORMANCE</p>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = location.pathname === item.path
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors w-full ${
                isActive
                  ? 'bg-green-100 text-green-700'
                  : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* User Profile */}
      <div className="p-4 border-t border-gray-200">
        <button className="w-full flex items-center justify-center p-3 rounded-lg hover:bg-gray-100 transition-colors">
          <User size={20} className="text-gray-600" />
        </button>
      </div>
    </aside>
  )
}
