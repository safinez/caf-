import React from 'react';
import { MenuItem } from '../types';

interface MenuSectionProps {
  id: string;
  title: string;
  icon: React.ReactNode;
  items: MenuItem[];
}

const MenuSection: React.FC<MenuSectionProps> = ({ id, title, icon, items }) => {
  return (
    <section id={id} className="mb-8 scroll-mt-24">
      <div className="bg-white/90 backdrop-blur-sm rounded-3xl p-6 shadow-lg border border-latte/20">
        <div className="flex flex-col items-center mb-6">
          <div className="bg-gradient-to-br from-espresso to-mocha text-white p-3 rounded-full mb-3 shadow-md">
            {icon}
          </div>
          <h2 className="text-2xl font-serif font-bold text-espresso tracking-wide text-center uppercase relative">
            {title}
            <span className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-caramel/50 rounded-full"></span>
          </h2>
        </div>

        <div className="space-y-3">
          {items.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center justify-between py-2 border-b border-latte/20 last:border-0 hover:bg-cream/20 transition-colors rounded-lg px-2"
            >
              <span className="text-espresso font-medium text-lg leading-snug">
                {item.name}
              </span>
              
              {item.price !== undefined && (
                <div className="flex items-center space-x-1 whitespace-nowrap pl-4">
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

export default MenuSection;