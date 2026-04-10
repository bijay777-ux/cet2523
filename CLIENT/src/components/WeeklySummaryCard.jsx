export default function WeeklySummaryCard({
  days = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"],
  activityData = [0, 0, 0, 0, 0, 0, 0],
  efficiencyScore = 0,
  dateRangeLabel = "Last 7 days",
}) {
  const maxValue = Math.max(...activityData, 1);

  return (
    <div className="bg-white rounded-xl p-8 border border-gray-200 h-full">
      <div className="flex items-start justify-between mb-8">
        <div>
          <h3 className="text-xl font-bold text-gray-900 mb-1">
            Weekly Summary
          </h3>
          <p className="text-sm text-gray-600">
            Activity tracked from {dateRangeLabel}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs font-bold text-gray-600 tracking-wider mb-1">
            EFFICIENCY SCORE
          </p>
          <p className="text-4xl font-bold text-green-600">
            {efficiencyScore}%
          </p>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="flex items-end justify-between h-48 gap-3">
        {days.map((day, idx) => (
          <div key={day} className="flex flex-col items-center gap-2 flex-1">
            <div
              className="w-full bg-gray-100 rounded-t-lg overflow-hidden flex items-end justify-center"
              style={{ height: "150px" }}
            >
              <div
                className="w-full bg-linear-to-t from-green-500 to-green-400 rounded-t transition-all"
                style={{ height: `${(activityData[idx] / maxValue) * 100}%` }}
              />
            </div>
            <span className="text-xs font-semibold text-gray-600">{day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
