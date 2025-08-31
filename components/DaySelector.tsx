import React, { useRef, useEffect, useState } from 'react';

interface DaySelectorProps {
  selectedDay: number;
  onDayChange: (day: number) => void;
  completedDays: Set<number>;
}

export const DaySelector: React.FC<DaySelectorProps> = ({ selectedDay, onDayChange, completedDays }) => {
  const days = Array.from({ length: 30 }, (_, i) => i + 1);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (el) {
      const totalScrollableWidth = el.scrollWidth - el.clientWidth;
      if (totalScrollableWidth > 0) {
        const progress = (el.scrollLeft / totalScrollableWidth) * 100;
        setScrollProgress(progress);
      } else {
        setScrollProgress(0);
      }
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      const activeButton = container.children[selectedDay - 1] as HTMLElement;
      if (activeButton) {
        const containerRect = container.getBoundingClientRect();
        const buttonRect = activeButton.getBoundingClientRect();
        
        const scrollLeft = container.scrollLeft + buttonRect.left - containerRect.left - (containerRect.width / 2) + (buttonRect.width / 2);
        
        container.scrollTo({
          left: scrollLeft,
          behavior: 'smooth'
        });
      }
    }
  }, [selectedDay]);

  return (
    <div className="relative">
      <div className="w-full h-1.5 bg-pink-100 rounded-full mb-4 overflow-hidden">
        <div
          className="h-full bg-pink-500 rounded-full transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div
        ref={scrollContainerRef}
        onScroll={handleScroll}
        className="no-scrollbar flex items-center space-x-2 overflow-x-auto pb-4 -mx-4 px-4"
      >
        {days.map(day => {
          const isCompleted = completedDays.has(day);
          const isSelected = selectedDay === day;

          let buttonClass = 'bg-white text-pink-500 hover:bg-pink-100 hover:scale-105 shadow-md';
          if (isSelected) {
            buttonClass = 'bg-pink-500 text-white shadow-lg transform scale-110';
          } else if (isCompleted) {
            buttonClass = 'bg-green-500 text-white shadow-md hover:bg-green-600';
          }

          return (
            <button
              key={day}
              onClick={() => onDayChange(day)}
              className={`
                flex-shrink-0 w-12 h-12 rounded-full text-sm font-semibold transition-all duration-300 ease-in-out
                flex items-center justify-center
                focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-400
                ${buttonClass}
              `}
            >
              {isCompleted && !isSelected ? <i className="fa-solid fa-check text-xl"></i> : day}
            </button>
          )
        })}
      </div>
    </div>
  );
};