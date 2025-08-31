import React from 'react';
import { WorkoutDay } from '../types';
import { PlanCard } from './ui/PlanCard';

interface WorkoutPlanProps {
  plan: WorkoutDay;
  checkedItems: { [key: string]: boolean };
  onCheckItem: (key: string) => void;
}

export const WorkoutPlan: React.FC<WorkoutPlanProps> = ({ plan, checkedItems, onCheckItem }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center text-pink-500">Today's Movement</h2>
      <div className="bg-white p-6 rounded-xl shadow-lg border border-pink-100">
        <div className="flex items-center gap-3 text-emerald-500">
            <i className="fa-solid fa-bullseye fa-fw text-xl"></i>
            <h3 className="text-xl font-semibold">Focus: <span className="font-normal">{plan.target}</span></h3>
        </div>
      </div>
      <PlanCard title="Warm-up (10 min)" items={plan.warmUp} icon={<i className="fa-solid fa-fire fa-fw text-xl"></i>} color="blue" day={plan.day} planType="warmup" checkedItems={checkedItems} onCheckItem={onCheckItem} />
      <PlanCard title="Workout (25 min)" items={plan.workout} icon={<i className="fa-solid fa-dumbbell fa-fw text-xl"></i>} color="purple" day={plan.day} planType="workout" checkedItems={checkedItems} onCheckItem={onCheckItem} />
      <PlanCard title="Stretch (5 min)" items={plan.stretch} icon={<i className="fa-solid fa-child-reaching fa-fw text-xl"></i>} color="teal" day={plan.day} planType="stretch" checkedItems={checkedItems} onCheckItem={onCheckItem} />
    </div>
  );
};