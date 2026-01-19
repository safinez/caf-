import React from 'react';
import { MENU_DATA } from '../constants';

const Navigation: React.FC = () => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="sticky top-0 z-50 bg-warm-white/95 backdrop-blur-md shadow-sm border-b border-latte/30 py-3">
      <div className="overflow-x-auto no-scrollbar px-4 flex space-x-3 max-w-2xl mx-auto">
        {MENU_DATA.map((category) => (
          <button
            key={category.id}
            onClick={() => scrollToSection(category.id)}
            className="flex-shrink-0 px-4 py-2 rounded-full bg-cream text-espresso text-sm font-bold whitespace-nowrap hover:bg-caramel hover:text-white transition-all active:scale-95 border border-latte/50"
          >
            {category.title.split(' ')[0]} {/* Show first word for compactness */}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Navigation;