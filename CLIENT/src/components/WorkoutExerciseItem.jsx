import { Trash2, CheckCircle } from 'lucide-react'

export default function WorkoutExerciseItem({ exercise, onRemove }) {
  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200 flex items-center justify-between hover:border-gray-300 transition-all">
      <div className="flex items-center gap-4">
        <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
          <CheckCircle size={20} className="text-green-600" />
        </div>
        <div>
          <h4 className="font-semibold text-gray-900">{exercise.name}</h4>
          <p className="text-sm text-gray-600">{exercise.reps}</p>
        </div>
      </div>
      <button
        onClick={onRemove}
        className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
      >
        <Trash2 size={18} />
      </button>
    </div>
  )
}
