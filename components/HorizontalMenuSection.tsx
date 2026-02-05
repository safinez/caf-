import React from 'react';
import { MenuItem } from '../types';

interface HorizontalMenuSectionProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: MenuItem[];
}

const HorizontalMenuSection: React.FC<HorizontalMenuSectionProps> = ({ id, title, icon, items }) => {
  return (
    <section id={id} className="scroll-mt-24 h-full">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-latte/20 h-full flex flex-col hover:shadow-xl transition-shadow duration-300">
        {/* Header */}
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gradient-to-br from-espresso to-mocha text-white p-3 rounded-full mb-3 shadow-md">
            {icon}
          </div>
          <h2 className="text-2xl font-serif font-bold text-espresso tracking-wide text-center uppercase relative">
            {title}
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-caramel/50 rounded-full"></span>
          </h2>
        </div>

        {/* Vertical List of Items */}
        <div className="space-y-3 flex-grow">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="bg-warm-white rounded-xl p-3 flex flex-row items-center justify-between border border-latte/20 shadow-sm hover:border-caramel/30 hover:bg-cream/30 transition-all duration-200 group"
            >
              {/* Name - Aligned left */}
              <span className="text-espresso font-medium text-lg leading-tight text-left pr-2 group-hover:text-caramel transition-colors">
                {item.name}
              </span>
              
              {/* Price - Aligned right, same line */}
              {item.price !== undefined && (
                <div className="flex items-center space-x-1 whitespace-nowrap pl-2 border-l border-latte/10 h-8">
                  <span className="text-caramel font-bold text-xl font-serif">
                    {item.price.toFixed(item.price % 1 === 0 ? 0 : 1)}
                  </span>
                  <span className="text-xs text-mocha uppercase font-bold pt-1">DT</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HorizontalMenuSection;