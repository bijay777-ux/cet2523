import { Eye } from 'lucide-react'

export default function PersonalBestsCard({
  bestStreakDays = 0,
  bestStreakPeriod = "N/A",
  longestWorkoutName = "N/A",
  longestWorkoutDuration = 0,
  maxCaloriesName = "N/A",
  maxCalories = 0,
}) {
  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 h-full">
      <div className="flex items-center gap-2 mb-6">
        <Eye size={20} className="text-green-600" />
        <h3 className="text-lg font-bold text-gray-900">Personal Bests</h3>
      </div>

      <div className="space-y-6">
        {/* Best Streak */}
        <div className="pb-6 border-b border-gray-100">
          <p className="text-xs font-bold text-gray-600 tracking-wider mb-2">
            BEST STREAK
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-2xl font-bold text-gray-900">
              {bestStreakPeriod}
            </p>
            <p className="text-3xl font-bold text-green-600">
              {bestStreakDays}
            </p>
            <p className="text-sm font-medium text-gray-600">days</p>
          </div>
        </div>

        {/* Longest Workout */}
        <div className="pb-6 border-b border-gray-100">
          <p className="text-xs font-bold text-gray-600 tracking-wider mb-2">
            LONGEST WORKOUT
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-semibold text-gray-900">
              {longestWorkoutName}
            </p>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <p className="text-3xl font-bold text-green-600">
              {Math.floor(longestWorkoutDuration / 60)}h
            </p>
            <p className="text-2xl font-bold text-green-600">
              {longestWorkoutDuration % 60}m
            </p>
          </div>
        </div>

        {/* Most Calories */}
        <div>
          <p className="text-xs font-bold text-gray-600 tracking-wider mb-2">
            MOST CALORIES
          </p>
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-semibold text-gray-900">
              {maxCaloriesName}
            </p>
          </div>
          <div className="flex items-baseline gap-1 mt-1">
            <p className="text-3xl font-bold text-green-600">
              {maxCalories.toLocaleString()}
            </p>
          </div>
        </div>
      </div>

      {/* View All Achievements */}
      <button className="w-full mt-6 text-green-600 hover:text-green-700 font-medium text-sm flex items-center justify-center gap-1">
        View All Achievements
        <span>→</span>
      </button>
    </div>
  );
}
