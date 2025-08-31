import React from 'react';
import { MealDay } from '../types';
import { PlanCard } from './ui/PlanCard';

interface MealPlanProps {
  plan: MealDay;
  checkedItems: { [key: string]: boolean };
  onCheckItem: (key: string) => void;
}

export const MealPlan: React.FC<MealPlanProps> = ({ plan, checkedItems, onCheckItem }) => {
  return (
    <div className="space-y-6 mt-12 lg:mt-0">
      <h2 className="text-3xl font-bold text-center text-rose-500">Nourish Your Body</h2>
      <PlanCard title="Breakfast" items={[plan.breakfast]} icon={<i className="fa-solid fa-mug-saucer fa-fw text-xl"></i>} color="yellow" day={plan.day} planType="breakfast" checkedItems={checkedItems} onCheckItem={onCheckItem} />
      <PlanCard title="Lunch" items={[plan.lunch]} icon={<i className="fa-solid fa-sun fa-fw text-xl"></i>} color="orange" day={plan.day} planType="lunch" checkedItems={checkedItems} onCheckItem={onCheckItem} />
      <PlanCard title="Dinner" items={[plan.dinner]} icon={<i className="fa-solid fa-moon fa-fw text-xl"></i>} color="red" day={plan.day} planType="dinner" checkedItems={checkedItems} onCheckItem={onCheckItem} />
      <PlanCard 
        title="Stay Hydrated" 
        items={Array(8).fill("A glass of water")} 
        icon={<i className="fa-solid fa-droplet fa-fw text-xl"></i>} 
        color="cyan" 
        day={plan.day} 
        planType="hydration" 
        checkedItems={checkedItems} 
        onCheckItem={onCheckItem} 
      />
    </div>
  );
};