import React, { useState } from 'react';
import { MENU_DATA } from './constants';
import MenuSection from './components/MenuSection';
import Navigation from './components/Navigation';
import QRCodeModal from './components/QRCodeModal';
import { Coffee, QrCode } from 'lucide-react';

function App() {
  const [isQRModalOpen, setIsQRModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-warm-white bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-latte/20 via-warm-white to-warm-white">
      {/* Decorative background elements */}
      <div className="fixed top-0 left-0 w-full h-64 bg-gradient-to-b from-caramel/10 to-transparent pointer-events-none" />
      
      {/* Header */}
      <header className="relative pt-10 pb-6 px-4 text-center">
        {/* QR Code Button - Top Right */}
        <div className="absolute top-4 right-4">
          <button 
            onClick={() => setIsQRModalOpen(true)}
            className="p-2 bg-white/80 backdrop-blur-sm text-espresso rounded-full shadow-sm border border-latte/30 hover:bg-caramel hover:text-white transition-all active:scale-95"
            aria-label="Afficher le QR Code"
          >
            <QrCode size={20} />
          </button>
        </div>

        <div className="max-w-md mx-auto">
          <div className="inline-flex items-center justify-center p-4 bg-espresso text-white rounded-full mb-4 shadow-lg ring-4 ring-caramel/20">
            <Coffee size={32} strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-serif font-bold text-espresso mb-2">
            Chez Daly
          </h1>
          <p className="text-mocha italic font-serif text-lg">
            "Pause & Enjoy"
          </p>
          <div className="w-16 h-1 bg-caramel mx-auto mt-4 rounded-full"></div>
        </div>
      </header>

      {/* Sticky Category Navigation */}
      <Navigation />

      {/* Main Content */}
      <main className="max-w-3xl mx-auto px-4 py-8 pb-20">
        <div className="space-y-6">
          {MENU_DATA.map((category) => (
            <MenuSection
              key={category.id}
              id={category.id}
              title={category.title}
              icon={category.icon}
              items={category.items}
            />
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-espresso text-cream py-8 text-center px-4 mt-auto">
        <div className="max-w-md mx-auto">
          <p className="font-serif italic text-lg opacity-80 mb-2">
            Merci de votre visite
          </p>
          <div className="w-8 h-px bg-latte mx-auto my-4 opacity-30"></div>
          <p className="text-xs uppercase tracking-widest opacity-50">
            © 2026 Chez Daly
          </p>
        </div>
      </footer>

      {/* QR Code Modal */}
      <QRCodeModal 
        isOpen={isQRModalOpen} 
        onClose={() => setIsQRModalOpen(false)} 
      />
    </div>
  );
}

export default App;