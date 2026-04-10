import { ChevronLeft, Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import WorkoutExerciseItem from "../components/WorkoutExerciseItem";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { workoutApi } from "@/lib/api";

export default function EditWorkoutPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const queryClient = useQueryClient();
  const [workoutData, setWorkoutData] = useState({
    name: "",
    type: "Strength",
    date: new Date().toISOString().split("T")[0],
    duration: "0",
    calories: "0",
    notes: "",
  });

  const [exercises, setExercises] = useState([]);

  const { data: workoutDetail, isLoading } = useQuery({
    queryKey: ["workout", id],
    queryFn: () => workoutApi.getById(id),
    enabled: Boolean(id),
  });

  const updateMutation = useMutation({
    mutationFn: (payload) => workoutApi.update(id, payload),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["workouts"] }),
        queryClient.invalidateQueries({ queryKey: ["workout", id] }),
      ]);
      toast.success("Workout updated successfully!");
      navigate("/workouts");
    },
    onError: () => {
      toast.error("Failed to update workout");
    },
  });

  useEffect(() => {
    if (!workoutDetail) {
      return;
    }

    setWorkoutData({
      name: workoutDetail.name || "",
      type: workoutDetail.type || "Strength",
      date: workoutDetail.date || new Date().toISOString().split("T")[0],
      duration: String(workoutDetail.duration || 0),
      calories: String(workoutDetail.calories || 0),
      notes: workoutDetail.notes || "",
    });

    setExercises(
      (workoutDetail.exercises || []).map((exercise) => ({
        id: exercise.id,
        name: exercise.name,
        reps: exercise.reps || "",
      })),
    );
  }, [workoutDetail]);

  const handleInputChange = (field, value) => {
    setWorkoutData({ ...workoutData, [field]: value });
  };

  const removeExercise = (id) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
  };

  const addExercise = () => {
    const newId = Math.max(...exercises.map((ex) => ex.id), 0) + 1;
    setExercises([
      ...exercises,
      { id: newId, name: "New Exercise", reps: "3x10 reps" },
    ]);
  };

  const handleUpdateWorkout = () => {
    if (!workoutData.name.trim()) {
      toast.error("Please enter a workout name");
      return;
    }
    if (exercises.length === 0) {
      toast.error("Please add at least one exercise");
      return;
    }
    const payload = {
      ...workoutData,
      duration: Number(workoutData.duration || 0),
      calories: Number(workoutData.calories || 0),
      exercises: exercises.map((exercise) => ({
        name: exercise.name,
        reps: exercise.reps,
        sets: Number.parseInt(exercise.reps, 10) || null,
      })),
    };

    updateMutation.mutate(payload);
  };

  const handleCancel = () => {
    navigate(-1);
  };

  if (isLoading) {
    return <div className="p-8 text-gray-500">Loading workout...</div>;
  }

  return (
    <div className="p-8 h-full bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
        >
          <ChevronLeft size={20} className="text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold text-gray-900">Edit Workout</h1>
      </div>

      <div className="max-w-2xl">
        {/* Tabs */}
        <div className="flex gap-8 mb-8 border-b border-gray-200">
          <button className="pb-3 font-medium text-gray-900 border-b-2 border-green-600">
            Dashboard
          </button>
          <button className="pb-3 font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
            Workouts
          </button>
          <button className="pb-3 font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
            Progress
          </button>
          <button className="pb-3 font-medium text-gray-600 hover:text-gray-900 border-b-2 border-transparent">
            Community
          </button>
        </div>

        {/* Session Details */}
        <div className="mb-12">
          <p className="text-sm font-bold text-green-600 tracking-wider mb-2">
            SESSION DETAILS
          </p>
          <h2 className="text-4xl font-bold text-gray-900 mb-8">
            Refine Your <span className="text-green-600">Performance.</span>
          </h2>

          <div className="bg-white rounded-xl p-6 border border-gray-200 space-y-6">
            {/* Workout Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Workout Name
              </label>
              <input
                type="text"
                value={workoutData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
              />
            </div>

            {/* Type and Date */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Type
                </label>
                <select
                  value={workoutData.type}
                  onChange={(e) => handleInputChange("type", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
                >
                  <option>Strength</option>
                  <option>Cardio</option>
                  <option>Flexibility</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Date
                </label>
                <input
                  type="date"
                  value={workoutData.date}
                  onChange={(e) => handleInputChange("date", e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
                />
              </div>
            </div>

            {/* Duration and Calories */}
            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Duration (min)
                </label>
                <input
                  type="number"
                  value={workoutData.duration}
                  onChange={(e) =>
                    handleInputChange("duration", e.target.value)
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Calories Burned
                </label>
                <input
                  type="number"
                  value={workoutData.calories}
                  onChange={(e) =>
                    handleInputChange("calories", e.target.value)
                  }
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Notes
              </label>
              <textarea
                value={workoutData.notes}
                onChange={(e) => handleInputChange("notes", e.target.value)}
                rows="4"
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Exercises Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-2xl font-bold text-gray-900">Exercises</h3>
            <p className="text-sm text-gray-600">
              {exercises.length} total Movements
            </p>
          </div>

          <div className="space-y-3 mb-4">
            {exercises.map((exercise) => (
              <WorkoutExerciseItem
                key={exercise.id}
                exercise={exercise}
                onRemove={() => removeExercise(exercise.id)}
              />
            ))}
          </div>

          {/* Add Exercise Button */}
          <button
            onClick={addExercise}
            className="w-full px-4 py-3 rounded-lg border-2 border-gray-300 text-gray-700 font-semibold hover:border-green-600 hover:text-green-600 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add Exercise
          </button>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={handleUpdateWorkout}
            disabled={updateMutation.isPending}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg"
          >
            {updateMutation.isPending ? "Updating..." : "Update Workout"}
          </Button>
          <button
            onClick={handleCancel}
            className="w-full text-gray-600 hover:text-gray-900 font-medium py-2"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
