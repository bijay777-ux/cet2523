import { CheckCircle, AlertCircle, X } from 'lucide-react'

export default function Toast({ message, type = 'success', onClose }) {
  const isSuccess = type === 'success'

  return (
    <div
      className={`flex items-center gap-3 px-6 py-3 rounded-lg font-medium text-white shadow-lg animate-slideDown ${
        isSuccess ? 'bg-green-600' : 'bg-red-600'
      }`}
    >
      {isSuccess ? (
        <CheckCircle size={20} className="flex-shrink-0" />
      ) : (
        <AlertCircle size={20} className="flex-shrink-0" />
      )}
      <span className="flex-1">{message}</span>
      <button
        onClick={onClose}
        className="p-1 hover:bg-white/20 rounded transition-colors flex-shrink-0"
      >
        <X size={16} />
      </button>
    </div>
  )
}
