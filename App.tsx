import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Header } from './components/Header';
import { DaySelector } from './components/DaySelector';
import { WorkoutPlan } from './components/WorkoutPlan';
import { MealPlan } from './components/MealPlan';
import { Confetti } from './components/Confetti';
import { Timer } from './components/Timer';
import { workoutPlan } from './data/workoutData';
import { mealPlan } from './data/mealData';

const CHECKED_ITEMS_STORAGE_KEY = 'postpartumPlanCheckedItems';

const getTaskKeysForDay = (day: number) => {
  const keys: string[] = [];
  const workout = workoutPlan.find(w => w.day === day);
  const meal = mealPlan.find(m => m.day === day);

  if (workout) {
    workout.warmUp.forEach((_, i) => keys.push(`day-${day}-warmup-${i}`));
    workout.workout.forEach((_, i) => keys.push(`day-${day}-workout-${i}`));
    workout.stretch.forEach((_, i) => keys.push(`day-${day}-stretch-${i}`));
  }
  if (meal) {
    keys.push(`day-${day}-breakfast-0`);
    keys.push(`day-${day}-lunch-0`);
    keys.push(`day-${day}-dinner-0`);
    // Add keys for 8 glasses of water
    const waterGlasses = 8;
    for (let i = 0; i < waterGlasses; i++) {
        keys.push(`day-${day}-hydration-${i}`);
    }
  }
  return keys;
};

const App: React.FC = () => {
  const [selectedDay, setSelectedDay] = useState<number>(1);
  const [showConfetti, setShowConfetti] = useState(false);
  const [checkedItems, setCheckedItems] = useState<{ [key: string]: boolean }>(() => {
    try {
      const storedItems = window.localStorage.getItem(CHECKED_ITEMS_STORAGE_KEY);
      return storedItems ? JSON.parse(storedItems) : {};
    } catch (error) {
      console.error("Error reading from localStorage", error);
      return {};
    }
  });
  
  const completedDays = useMemo(() => {
    const completed = new Set<number>();
    for (let day = 1; day <= 30; day++) {
      const tasks = getTaskKeysForDay(day);
      if (tasks.length > 0 && tasks.every(task => checkedItems[task])) {
        completed.add(day);
      }
    }
    return completed;
  }, [checkedItems]);

  const prevCompletedDaysRef = useRef<Set<number>>(completedDays);

  useEffect(() => {
    try {
      window.localStorage.setItem(CHECKED_ITEMS_STORAGE_KEY, JSON.stringify(checkedItems));

      const prevCompletedDays = prevCompletedDaysRef.current;
      if (completedDays.has(selectedDay) && !prevCompletedDays.has(selectedDay)) {
          setShowConfetti(true);
          setTimeout(() => setShowConfetti(false), 4000);
      }
      prevCompletedDaysRef.current = completedDays;

    } catch (error) {
      console.error("Error writing to localStorage", error);
    }
  }, [checkedItems, completedDays, selectedDay]);

  const handleCheckItem = (itemKey: string) => {
    setCheckedItems(prev => ({
      ...prev,
      [itemKey]: !prev[itemKey],
    }));
  };

  const currentWorkout = useMemo(() => {
    return workoutPlan.find(plan => plan.day === selectedDay);
  }, [selectedDay]);

  const currentMeal = useMemo(() => {
    return mealPlan.find(plan => plan.day === selectedDay);
  }, [selectedDay]);

  return (
    <div className="min-h-screen bg-pink-50 text-gray-800 antialiased">
      {showConfetti && <Confetti />}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Header completedDaysCount={completedDays.size} />
        <DaySelector selectedDay={selectedDay} onDayChange={setSelectedDay} completedDays={completedDays} />
        
        <main className="mt-8">
          {currentWorkout && currentMeal ? (
            <div className="grid grid-cols-1 lg:grid-cols-2 lg:gap-12">
              <WorkoutPlan plan={currentWorkout} checkedItems={checkedItems} onCheckItem={handleCheckItem} />
              <MealPlan plan={currentMeal} checkedItems={checkedItems} onCheckItem={handleCheckItem} />
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-lg shadow-md">
              <p className="text-xl text-gray-500">Please select a day to see the plan.</p>
            </div>
          )}
        </main>
        
        <footer className="text-center mt-12 py-4 text-pink-400">
          <p>Disclaimer: Always consult with your healthcare provider before starting any new exercise or diet plan.</p>
          <p>&copy; 2025 Kiwiya Wellness Journey by <a href="https://kiwiorbit.vercel.app/" target="_blank" rel="noopener noreferrer" className="hover:underline">Kiwi Orbit</a>.</p>
          <p>
            <a href="tel:+64223259094" className="hover:underline">+64 2232 59094</a>
          </p>
        </footer>
      </div>
      <Timer />
    </div>
  );
};

export default App;