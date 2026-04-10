import { ChevronRight } from 'lucide-react'

export default function ExerciseCard({ exercise }) {
  const muscleGroupColors = {
    CHEST: 'bg-red-100 text-red-700',
    LEGS: 'bg-blue-100 text-blue-700',
    BACK: 'bg-purple-100 text-purple-700',
    SHOULDERS: 'bg-yellow-100 text-yellow-700',
    CORE: 'bg-orange-100 text-orange-700',
    ARMS: 'bg-pink-100 text-pink-700',
  }

  const colorClass = muscleGroupColors[exercise.muscle] || 'bg-green-100 text-green-700'

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg hover:border-green-300 transition-all cursor-pointer group">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
            {exercise.name}
          </h3>
          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${colorClass}`}>
            {exercise.muscle}
          </span>
        </div>
        <ChevronRight size={20} className="text-gray-400 group-hover:text-green-600 transition-colors transform group-hover:translate-x-1" />
      </div>

      <div className="mt-6 pt-4 border-t border-gray-100">
        <p className="text-sm font-semibold text-gray-500 tracking-wide">{exercise.sets}</p>
      </div>
    </div>
  )
}
