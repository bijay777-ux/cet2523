import { useNavigate } from 'react-router-dom'
import { Plus } from 'lucide-react'
import { useQuery } from "@tanstack/react-query";
import { workoutApi } from "@/lib/api";

export default function WorkoutsPage() {
  const navigate = useNavigate()
  const {
    data: workouts = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["workouts"],
    queryFn: workoutApi.list,
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Workouts</h1>
        <p className="text-gray-600">View and manage your workout sessions</p>
      </div>

      {/* Workouts List */}
      <div className="space-y-4">
        {isLoading ? (
          <p className="text-gray-500">Loading workouts...</p>
        ) : null}
        {isError ? (
          <p className="text-red-500">Failed to load workouts.</p>
        ) : null}

        {!isLoading && !isError && workouts.length === 0 ? (
          <p className="text-gray-500">
            No workouts found. Start by logging one.
          </p>
        ) : null}

        {workouts.map((workout) => (
          <button
            key={workout.id}
            onClick={() => navigate(`/workouts/${workout.id}`)}
            className="w-full bg-white border border-gray-200 rounded-lg p-6 hover:border-green-300 hover:shadow-lg transition-all text-left"
          >
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {workout.name}
            </h3>
            <p className="text-sm text-gray-600">
              {new Date(workout.date).toLocaleDateString()} •{" "}
              {workout.duration || 0} mins • {workout.calories || 0} kcal
            </p>
          </button>
        ))}
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate("/workouts/log")}
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
      >
        <Plus size={28} />
      </button>
    </div>
  );
}
