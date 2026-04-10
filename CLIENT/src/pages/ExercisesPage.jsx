import { Search, Plus } from 'lucide-react'
import { useState } from 'react'
import { useQuery } from "@tanstack/react-query";
import { toast } from 'sonner'
import ExerciseCard from '../components/ExerciseCard'
import { Button } from '@/components/ui/button'
import { exerciseApi } from "@/lib/api";

export default function ExercisesPage() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const {
    data: exercises = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["exercises"],
    queryFn: exerciseApi.list,
  });

  const handleAddExercise = () => {
    toast.info("Add New Exercise feature coming soon!");
  };

  const handleExploreLibrary = () => {
    toast.info("Global Library feature coming soon!");
  };

  const filters = [
    { id: "all", label: "All" },
    { id: "strength", label: "Strength" },
    { id: "cardio", label: "Cardio" },
    { id: "flexibility", label: "Flexibility" },
  ];

  const filteredExercises = exercises
    .filter((exercise) =>
      activeFilter === "all"
        ? true
        : exercise.category.toLowerCase() === activeFilter,
    )
    .filter((exercise) =>
      exercise.name.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    .map((exercise) => ({
      id: exercise.id,
      name: exercise.name,
      category: exercise.category,
      muscle: exercise.muscle_group,
      sets:
        exercise.description || `${exercise.category.toUpperCase()} ROUTINE`,
    }));

  return (
    <div className="p-8 h-full bg-gray-50">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Exercises</h1>
          <p className="text-gray-600">
            Manage your editorial fitness library.
          </p>
        </div>
        <Button
          onClick={handleAddExercise}
          className="bg-gray-200 hover:bg-gray-300 text-gray-900 font-semibold"
        >
          <Plus size={18} className="mr-2" />
          Add New Exercise
        </Button>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 flex items-center gap-4">
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search
            className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400"
            size={20}
          />
          <input
            type="text"
            placeholder="Search exercises..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 rounded-lg border border-gray-200 bg-white focus:outline-none focus:border-green-500 focus:ring-1 focus:ring-green-300"
          />
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2">
          {filters.map((filter) => (
            <button
              key={filter.id}
              onClick={() => setActiveFilter(filter.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                activeFilter === filter.id
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Exercise Grid */}
      <div className="grid grid-cols-2 gap-6 mb-12">
        {isLoading ? (
          <p className="text-gray-500">Loading exercises...</p>
        ) : null}
        {isError ? (
          <p className="text-red-500">Failed to load exercises.</p>
        ) : null}
        {filteredExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>

      {/* Empty State / CTA Section */}
      <div className="bg-linear-to-br from-gray-100 to-gray-50 border border-gray-200 rounded-2xl p-12 text-center">
        <div className="flex justify-center mb-6">
          <div className="w-16 h-16 bg-gray-300 rounded-full flex items-center justify-center">
            <span className="text-2xl">💪</span>
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-900 mb-3">
          Build Your Signature Routine
        </h3>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Can't find a specific movement? Add custom exercises to your editorial
          fitness library to track progress your way.
        </p>
        <Button
          onClick={handleExploreLibrary}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-8 py-3 rounded-full"
        >
          Explore Global Library
        </Button>
      </div>

      {/* Floating Action Button */}
      <button className="fixed bottom-8 right-8 w-16 h-16 bg-green-600 hover:bg-green-700 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105">
        <Plus size={28} />
      </button>
    </div>
  );
}
