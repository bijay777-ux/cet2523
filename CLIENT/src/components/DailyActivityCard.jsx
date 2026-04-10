import { Activity } from 'lucide-react'

export default function DailyActivityCard({ activityData = [60, 50, 70] }) {
  return (
    <div className="bg-green-400 rounded-2xl p-8 text-white shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <Activity size={24} className="text-green-700" />
        <h3 className="text-2xl font-bold">Daily Activity</h3>
      </div>

      <div className="space-y-4">
        {activityData.slice(0, 3).map((value, index) => (
          <div key={index}>
            <div className="flex gap-2 h-6 rounded-full overflow-hidden bg-green-300">
              <div
                className="bg-green-700 rounded-full"
                style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
              />
              <div className="flex-1 bg-green-200" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
