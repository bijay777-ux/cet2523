import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { useQuery } from "@tanstack/react-query";
import StatCard from '../components/StatCard'
import WorkoutList from '../components/WorkoutList'
import PeakMetricsSection from '../components/PeakMetricsSection'
import DailyActivityCard from '../components/DailyActivityCard'
import { Calendar, Clock, Flame } from 'lucide-react'
import { workoutApi } from "@/lib/api";

export default function DashboardPage() {
  const navigate = useNavigate()
  const { data: workouts = [], isLoading } = useQuery({
    queryKey: ["workouts"],
    queryFn: workoutApi.list,
  });

  const totalTime = workouts.reduce(
    (sum, workout) => sum + (workout.duration || 0),
    0,
  );
  const totalCalories = workouts.reduce(
    (sum, workout) => sum + (workout.calories || 0),
    0,
  );
  const recentWorkouts = workouts.slice(0, 3);

  const recentDurations = recentWorkouts.map(
    (workout) => workout.duration || 0,
  );
  const maxRecentDuration = Math.max(...recentDurations, 1);
  const activityData = recentDurations.map((value) =>
    Math.round((value / maxRecentDuration) * 100),
  );

  const avgCalories = workouts.length ? totalCalories / workouts.length : 0;
  const avgDuration = workouts.length ? totalTime / workouts.length : 0;
  const metabolismPct = Math.round((avgCalories / 300) * 100 - 100);
  const energyPct = Math.round((avgDuration / 45) * 100 - 100);

  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-10">
        <h2 className="text-4xl font-bold text-gray-900 mb-2">
          {greeting}, Athlete!
        </h2>
        <p className="text-gray-600">
          {workouts.length > 0
            ? `You have logged ${workouts.length} workouts so far. Keep the momentum!`
            : "Start your first workout today and build momentum."}
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-3 gap-6 mb-12">
        <StatCard
          icon={Calendar}
          label="WEEKLY GOAL"
          value={workouts.length.toString()}
          subtitle="Workouts This Week"
        />
        <StatCard
          icon={Clock}
          label="TOTAL TIME"
          value={totalTime.toString()}
          subtitle="Total Minutes"
        />
        <StatCard
          icon={Flame}
          label="ENERGY EXPENDED"
          value={totalCalories.toString()}
          subtitle="Calories Burned"
        />
      </div>

      {/* Peak Metrics & Daily Activity */}
      <div className="grid grid-cols-2 gap-6 mb-12">
        <PeakMetricsSection
          metabolismPct={metabolismPct}
          energyPct={energyPct}
        />
        <DailyActivityCard
          activityData={activityData.length ? activityData : [0, 0, 0]}
        />
      </div>

      {/* Recent Workouts Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Recent Workouts</h3>
          <button
            onClick={() => navigate("/workouts")}
            className="text-green-600 hover:text-green-700 font-medium text-sm"
          >
            View All History
          </button>
        </div>
        {isLoading ? (
          <p className="text-gray-500">Loading workouts...</p>
        ) : (
          <WorkoutList
            workouts={recentWorkouts}
            onSelectWorkout={(workoutId) => navigate(`/workouts/${workoutId}`)}
          />
        )}
      </div>

      {/* Log Workout Button */}
      <div className="fixed bottom-8 left-56">
        <Button
          onClick={() => navigate("/workouts/log")}
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          Log Workout
        </Button>
      </div>

      {/* Floating Action Button */}
      <button
        onClick={() => navigate("/workouts/log")}
        className="fixed bottom-8 right-8 w-16 h-16 bg-green-500 hover:bg-green-600 rounded-full flex items-center justify-center text-white shadow-lg hover:shadow-xl transition-all transform hover:scale-105"
      >
        <Plus size={28} />
      </button>
    </div>
  );
}
