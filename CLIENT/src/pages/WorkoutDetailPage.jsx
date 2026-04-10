import { ChevronLeft, Share2, MoreVertical, CheckCircle } from 'lucide-react'
import { useNavigate, useParams } from "react-router-dom";
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { workoutApi } from "@/lib/api";

export default function WorkoutDetailPage() {
  const navigate = useNavigate()
  const { id } = useParams();
  const queryClient = useQueryClient();

  const {
    data: workoutData,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["workout", id],
    queryFn: () => workoutApi.getById(id),
    enabled: Boolean(id),
  });

  const deleteMutation = useMutation({
    mutationFn: () => workoutApi.remove(id),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["workouts"] });
      toast.success("Workout deleted successfully!");
      navigate("/workouts");
    },
    onError: () => {
      toast.error("Failed to delete workout.");
    },
  });

  const handleEdit = () => {
    navigate(`/workouts/${id}/edit`);
  }

  const handleDelete = () => {
    deleteMutation.mutate();
  }

  const handleShare = () => {
    toast.success('Workout link copied to clipboard!')
  }

  if (isLoading) {
    return <div className="p-8 text-gray-500">Loading workout details...</div>;
  }

  if (isError || !workoutData) {
    return <div className="p-8 text-red-500">Workout not found.</div>;
  }

  const exercises = workoutData.exercises || [];

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-600 hover:text-gray-900 font-medium"
          >
            <ChevronLeft size={20} />
            WORKOUT DETAIL
          </button>
          <div className="flex items-center gap-3">
            <button
              onClick={handleShare}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
            >
              <Share2 size={20} className="text-gray-600" />
            </button>
            <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
              <MoreVertical size={20} className="text-gray-600" />
            </button>
          </div>
        </div>

        {/* Workout Title & Meta */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            {workoutData.name}
          </h1>
          <div className="flex items-center gap-4">
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
              {workoutData.type}
            </span>
            <span className="text-gray-600 text-sm">
              {new Date(workoutData.date).toLocaleDateString()}
            </span>
            <span className="text-gray-600 text-sm">
              {workoutData.duration} mins
            </span>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-4 mb-12">
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-xs font-bold text-gray-600 tracking-wider mb-2">
              DURATION
            </p>
            <p className="text-3xl font-bold text-green-600">
              {workoutData.duration}
            </p>
            <p className="text-sm text-gray-600 mt-1">mins</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-xs font-bold text-gray-600 tracking-wider mb-2">
              CALORIES
            </p>
            <p className="text-3xl font-bold text-green-600">
              {workoutData.calories}
            </p>
            <p className="text-sm text-gray-600 mt-1">kcal</p>
          </div>
          <div className="bg-white rounded-lg p-6 border border-gray-200">
            <p className="text-xs font-bold text-gray-600 tracking-wider mb-2">
              EXERCISES
            </p>
            <p className="text-3xl font-bold text-green-600">
              {exercises.length}
            </p>
            <p className="text-sm text-gray-600 mt-1">moves</p>
          </div>
        </div>

        {/* Exercises Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Exercises</h3>
            <button className="text-green-600 hover:text-green-700 font-medium text-sm">
              Full Volume
            </button>
          </div>

          <div className="space-y-3">
            {exercises.map((exercise) => (
              <div
                key={exercise.id}
                className="bg-white rounded-lg p-5 border border-gray-200 flex items-center justify-between hover:border-green-300 transition-all"
              >
                <div>
                  <h4 className="font-semibold text-gray-900 mb-1">
                    {exercise.name}
                  </h4>
                  <p className="text-sm text-gray-600">
                    {exercise.sets ? `${exercise.sets} sets` : ""}{" "}
                    {exercise.reps ? `x ${exercise.reps}` : ""}
                  </p>
                </div>
                <CheckCircle size={24} className="text-green-600 shrink-0" />
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={handleEdit}
            className="bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
          >
            Edit Workout
          </Button>
          <button
            onClick={handleDelete}
            className="px-6 py-3 rounded-lg border-2 border-red-600 text-red-600 font-semibold hover:bg-red-50 transition-colors"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
