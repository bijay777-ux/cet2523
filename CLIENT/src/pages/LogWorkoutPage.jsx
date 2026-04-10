import { ChevronLeft, MoreVertical, Plus, Save } from 'lucide-react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { useMutation, useQueryClient } from "@tanstack/react-query";
import WorkoutExerciseItem from '../components/WorkoutExerciseItem'
import { workoutApi } from "@/lib/api";

export default function LogWorkoutPage() {
  const navigate = useNavigate()
  const queryClient = useQueryClient();
  const [workoutData, setWorkoutData] = useState({
    name: '',
    type: 'Strength',
    date: new Date().toISOString().split('T')[0],
    duration: '0',
    calories: '0',
    notes: '',
  })

  const [exercises, setExercises] = useState([]);

  const createMutation = useMutation({
    mutationFn: workoutApi.create,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["workouts"] });
      toast.success("Workout saved successfully!");
      navigate("/workouts");
    },
    onError: () => {
      toast.error("Failed to save workout");
    },
  });

  const handleInputChange = (field, value) => {
    setWorkoutData({ ...workoutData, [field]: value })
  }

  const removeExercise = (id) => {
    setExercises(exercises.filter((ex) => ex.id !== id))
  }

  const addExercise = () => {
    const newId = Math.max(...exercises.map((ex) => ex.id), 0) + 1
    setExercises([...exercises, { id: newId, name: "Exercise", reps: "" }]);
  }

  const handleSaveWorkout = () => {
    if (!workoutData.name.trim()) {
      toast.error('Please enter a workout name')
      return
    }
    if (exercises.length === 0) {
      toast.error('Please add at least one exercise')
      return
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

    createMutation.mutate(payload);
  }

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-12 max-w-2xl mx-auto">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate(-1)}
            className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ChevronLeft size={20} className="text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-900">Log Workout</h1>
        </div>
        <button className="p-2 hover:bg-gray-200 rounded-lg transition-colors">
          <MoreVertical size={20} className="text-gray-600" />
        </button>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Form Section */}
        <div className="space-y-6 mb-12">
          {/* Workout Name */}
          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-3">
              WORKOUT NAME
            </label>
            <input
              type="text"
              placeholder="e.g. Morning Run"
              value={workoutData.name}
              onChange={(e) => handleInputChange("name", e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
            />
          </div>

          {/* Type and Date Row */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-3">
                TYPE
              </label>
              <select
                value={workoutData.type}
                onChange={(e) => handleInputChange("type", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
              >
                <option>Strength</option>
                <option>Cardio</option>
                <option>Flexibility</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-3">
                DATE
              </label>
              <input
                type="date"
                value={workoutData.date}
                onChange={(e) => handleInputChange("date", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
              />
            </div>
          </div>

          {/* Duration and Calories Row */}
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-3">
                DURATION (MINS)
              </label>
              <input
                type="number"
                value={workoutData.duration}
                onChange={(e) => handleInputChange("duration", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-gray-700 tracking-wider mb-3">
                CALORIES BURNED
              </label>
              <input
                type="number"
                value={workoutData.calories}
                onChange={(e) => handleInputChange("calories", e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
              />
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-xs font-bold text-gray-700 tracking-wider mb-3">
              NOTES
            </label>
            <textarea
              placeholder="How did it feel?"
              value={workoutData.notes}
              onChange={(e) => handleInputChange("notes", e.target.value)}
              rows="4"
              className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-gray-50 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300 resize-none"
            />
          </div>
        </div>

        {/* Exercises Section */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-gray-900">Exercises</h3>
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
              {exercises.length} Added
            </span>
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
            className="w-full px-4 py-3 rounded-lg border-2 border-dashed border-green-600 text-green-600 font-semibold hover:bg-green-50 transition-colors flex items-center justify-center gap-2"
          >
            <Plus size={18} />
            Add Exercise
          </button>
        </div>

        {/* Save Button */}
        <button
          onClick={handleSaveWorkout}
          disabled={createMutation.isPending}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 px-6 rounded-full flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all"
        >
          <Save size={18} />
          {createMutation.isPending ? "Saving..." : "Save Workout"}
        </button>
      </div>
    </div>
  );
}
