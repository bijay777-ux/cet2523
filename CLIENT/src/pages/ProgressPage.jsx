import { Eye, Zap, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNavigate } from 'react-router-dom'
import { useQuery } from "@tanstack/react-query";
import WeeklySummaryCard from '../components/WeeklySummaryCard'
import PersonalBestsCard from '../components/PersonalBestsCard'
import ProgressStatCard from '../components/ProgressStatCard'
import { workoutApi } from "@/lib/api";

export default function ProgressPage() {
  const navigate = useNavigate()

  const { data: workouts = [], isLoading } = useQuery({
    queryKey: ["workouts"],
    queryFn: workoutApi.list,
  });

  const workoutDates = workouts
    .map((workout) => new Date(workout.date))
    .filter((date) => !Number.isNaN(date.getTime()));

  const now = new Date();
  const year = now.getFullYear();

  const totalMinutesThisYear = workouts
    .filter((workout) => new Date(workout.date).getFullYear() === year)
    .reduce((sum, workout) => sum + (workout.duration || 0), 0);

  const startOfWeek = new Date(now);
  startOfWeek.setHours(0, 0, 0, 0);
  startOfWeek.setDate(now.getDate() - now.getDay());

  const workoutsThisWeek = workoutDates.filter(
    (date) => date >= startOfWeek,
  ).length;

  const avgCalories = workouts.length
    ? Math.round(
        workouts.reduce((sum, workout) => sum + (workout.calories || 0), 0) /
          workouts.length,
      )
    : 0;

  const dayLabels = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
  const weeklyMinutes = [0, 0, 0, 0, 0, 0, 0];

  workouts.forEach((workout) => {
    const date = new Date(workout.date);
    if (Number.isNaN(date.getTime())) {
      return;
    }
    weeklyMinutes[date.getDay()] += workout.duration || 0;
  });

  const maxWeekly = Math.max(...weeklyMinutes, 1);
  const weeklyPercentages = weeklyMinutes.map((value) =>
    Math.round((value / maxWeekly) * 100),
  );
  const efficiencyScore = workouts.length
    ? Math.min(100, Math.round((workoutsThisWeek / 5) * 100))
    : 0;

  const sortedDates = [...workoutDates]
    .map((date) => new Date(date.toDateString()))
    .sort((a, b) => b.getTime() - a.getTime());

  let bestStreakDays = 0;
  let currentStreak = 0;
  let previousDate = null;

  for (const date of sortedDates) {
    if (!previousDate) {
      currentStreak = 1;
      bestStreakDays = 1;
      previousDate = date;
      continue;
    }

    const diffDays = Math.round((previousDate - date) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) {
      continue;
    }

    if (diffDays === 1) {
      currentStreak += 1;
    } else {
      currentStreak = 1;
    }

    bestStreakDays = Math.max(bestStreakDays, currentStreak);
    previousDate = date;
  }

  const longestWorkout = workouts.reduce(
    (max, workout) =>
      (workout.duration || 0) > (max.duration || 0) ? workout : max,
    { name: "N/A", duration: 0 },
  );

  const maxCaloriesWorkout = workouts.reduce(
    (max, workout) =>
      (workout.calories || 0) > (max.calories || 0) ? workout : max,
    { name: "N/A", calories: 0 },
  );

  const rangeStart = new Date(now);
  rangeStart.setDate(now.getDate() - 6);
  const dateRangeLabel = `${rangeStart.toLocaleDateString()} - ${now.toLocaleDateString()}`;

  return (
    <div className="p-8 h-full bg-gray-50 overflow-auto">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Your Momentum</h1>
        <p className="text-gray-600">
          Weekly consistency overview and all-time records.
        </p>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        {/* Weekly Summary - spans 2 columns */}
        <div className="col-span-2">
          <WeeklySummaryCard
            days={dayLabels}
            activityData={weeklyPercentages}
            efficiencyScore={efficiencyScore}
            dateRangeLabel={dateRangeLabel}
          />
        </div>

        {/* Personal Bests - right column */}
        <PersonalBestsCard
          bestStreakDays={bestStreakDays}
          bestStreakPeriod={now.getFullYear().toString()}
          longestWorkoutName={longestWorkout.name || "N/A"}
          longestWorkoutDuration={longestWorkout.duration || 0}
          maxCaloriesName={maxCaloriesWorkout.name || "N/A"}
          maxCalories={maxCaloriesWorkout.calories || 0}
        />
      </div>

      {/* Bottom Stats */}
      <div className="grid grid-cols-3 gap-6 mb-8">
        <ProgressStatCard
          icon={Zap}
          value={totalMinutesThisYear.toLocaleString()}
          label="Total Minutes This Year"
          bgColor="bg-green-100"
          iconColor="text-green-600"
        />
        <ProgressStatCard
          icon={Eye}
          value={workoutsThisWeek.toString()}
          label="Workouts Completed This Week"
          bgColor="bg-gray-100"
          iconColor="text-gray-600"
        />
        <ProgressStatCard
          icon={Heart}
          value={avgCalories.toString()}
          label="Average Calories Per Workout"
          bgColor="bg-gray-100"
          iconColor="text-gray-600"
          unit="kcal"
        />
      </div>

      {isLoading ? <p className="text-gray-500">Loading progress...</p> : null}

      {/* Start Workout Button */}
      <div className="fixed bottom-8 left-56">
        <Button
          onClick={() => navigate("/workouts/log")}
          className="bg-green-700 hover:bg-green-800 text-white font-semibold px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
        >
          Start Workout
        </Button>
      </div>
    </div>
  );
}
