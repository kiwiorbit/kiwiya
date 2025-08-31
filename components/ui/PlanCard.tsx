import React, { ReactNode } from 'react';

interface PlanCardProps {
  title: string;
  items: string[];
  icon: ReactNode;
  color: 'blue' | 'purple' | 'teal' | 'yellow' | 'orange' | 'red' | 'green' | 'cyan';
  day: number;
  planType: string;
  checkedItems: { [key: string]: boolean };
  onCheckItem: (key: string) => void;
}

const colorClasses = {
  blue: { bg: 'bg-blue-100', text: 'text-blue-800', border: 'border-blue-200' },
  purple: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-200' },
  teal: { bg: 'bg-teal-100', text: 'text-teal-800', border: 'border-teal-200' },
  yellow: { bg: 'bg-yellow-100', text: 'text-yellow-800', border: 'border-yellow-200' },
  orange: { bg: 'bg-orange-100', text: 'text-orange-800', border: 'border-orange-200' },
  red: { bg: 'bg-red-100', text: 'text-red-800', border: 'border-red-200' },
  green: { bg: 'bg-green-100', text: 'text-green-800', border: 'border-green-200' },
  cyan: { bg: 'bg-cyan-100', text: 'text-cyan-800', border: 'border-cyan-200' },
};

export const PlanCard: React.FC<PlanCardProps> = ({ title, items, icon, color, day, planType, checkedItems, onCheckItem }) => {
  const { bg, text, border } = colorClasses[color] || colorClasses.blue;

  return (
    <div className={`bg-white rounded-xl shadow-lg overflow-hidden border ${border}`}>
      <div className={`p-4 flex items-center space-x-3 ${bg} ${text}`}>
        {icon}
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      <ul className={`p-5 text-gray-700 ${planType === 'hydration' ? 'grid grid-cols-8 gap-2 place-items-center' : 'space-y-3'}`}>
        {items.map((item, index) => {
          const itemKey = `day-${day}-${planType}-${index}`;
          const isChecked = !!checkedItems[itemKey];
          
          if (planType === 'hydration') {
            return (
                 <li 
                    key={itemKey}
                    className="cursor-pointer group transform hover:scale-110 transition-transform"
                    onClick={() => onCheckItem(itemKey)}
                    role="checkbox"
                    aria-checked={isChecked}
                    tabIndex={0}
                    aria-label={`Water glass ${index + 1}`}
                    onKeyDown={(e) => {
                        if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        onCheckItem(itemKey);
                        }
                    }}
                >
                    <i className={`fa-solid fa-glass-water text-2xl ${isChecked ? 'text-cyan-500' : 'text-gray-300'} transition-colors`}></i>
                </li>
            )
          }

          return (
            <li 
              key={itemKey} 
              className="flex items-start space-x-3 cursor-pointer group"
              onClick={() => onCheckItem(itemKey)}
              role="checkbox"
              aria-checked={isChecked}
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') {
                  e.preventDefault();
                  onCheckItem(itemKey);
                }
              }}
            >
              <span className={`mt-1 text-lg ${text}`}>
                {isChecked ? <i className="fa-solid fa-circle-check"></i> : <i className="fa-regular fa-circle group-hover:text-current transition-colors"></i>}
              </span>
              <span className={`transition-all ${isChecked ? 'line-through text-gray-400' : ''}`}>
                {item}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
};