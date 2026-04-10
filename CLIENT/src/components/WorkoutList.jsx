import { Dumbbell, Zap, Leaf } from 'lucide-react'

const WorkoutItem = ({ icon: Icon, title, tag, tagColor, duration, date, calories }) => {
  const tagStyles = {
    strength: 'bg-red-100 text-red-700',
    cardio: 'bg-cyan-100 text-cyan-700',
    mobility: 'bg-green-100 text-green-700',
  }

  return (
    <div className="flex items-center justify-between p-5 bg-white rounded-lg border border-gray-200 hover:border-gray-300 transition-all">
      <div className="flex items-center gap-4 flex-1">
        <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
          <Icon size={24} className="text-gray-600" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{title}</h4>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-bold px-2 py-1 rounded-full ${tagStyles[tagColor]}`}>
              {tag}
            </span>
            <span className="text-xs text-gray-500">{duration}</span>
          </div>
        </div>
      </div>
      <div className="text-right">
        <p className="text-sm text-gray-600 mb-1">{date}</p>
        <p className="font-semibold text-gray-900">{calories}</p>
      </div>
    </div>
  )
}

const iconByType = {
  strength: Dumbbell,
  cardio: Zap,
  flexibility: Leaf,
};

const tagColorByType = {
  strength: "strength",
  cardio: "cardio",
  flexibility: "mobility",
};

export default function WorkoutList({ workouts = [], onSelectWorkout }) {
  if (!workouts.length) {
    return (
      <div className="rounded-lg border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
        No workouts yet. Start by logging your first workout.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {workouts.map((workout) => {
        const type = (workout.type || "strength").toLowerCase();
        const formatted = {
          icon: iconByType[type] || Dumbbell,
          title: workout.name,
          tag: workout.type?.toUpperCase() || "STRENGTH",
          tagColor: tagColorByType[type] || "strength",
          duration: `${workout.duration || 0} mins`,
          date: new Date(workout.date).toLocaleDateString(),
          calories: `${workout.calories || 0} kcal`,
        };

        return (
          <button
            key={workout.id}
            onClick={() => onSelectWorkout?.(workout.id)}
            className="w-full text-left"
          >
            <WorkoutItem {...formatted} />
          </button>
        );
      })}
    </div>
  );
}
