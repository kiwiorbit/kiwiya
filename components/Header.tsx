import React from 'react';

interface HeaderProps {
  completedDaysCount: number;
}

export const Header: React.FC<HeaderProps> = ({ completedDaysCount }) => {
  const progressPercentage = Math.round((completedDaysCount / 30) * 100);

  return (
    <header className="text-center mb-8 md:mb-12">
      <h1 className="text-4xl md:text-5xl font-bold text-pink-500 tracking-tight">
        Postpartum 30-Day Recovery Plan
      </h1>
      <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
        A gentle guide to rebuilding your strength, nourishing your body, and embracing your wellness journey, one day at a time.
      </p>

      <div className="mt-8 max-w-xl mx-auto">
        <div className="flex justify-between mb-1">
            <span className="text-base font-medium text-pink-700">Your 30-Day Progress</span>
            <span className="text-sm font-medium text-pink-700">{progressPercentage}% Complete</span>
        </div>
        <div className="w-full bg-pink-200 rounded-full h-2.5">
            <div 
              className="bg-pink-500 h-2.5 rounded-full transition-all duration-500" 
              style={{width: `${progressPercentage}%`}}
            ></div>
        </div>
      </div>
    </header>
  );
};