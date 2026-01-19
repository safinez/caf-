import React, { useState, useEffect } from 'react';
import QRCode from 'react-qr-code';
import { X, Link as LinkIcon } from 'lucide-react';

interface QRCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const QRCodeModal: React.FC<QRCodeModalProps> = ({ isOpen, onClose }) => {
  const [url, setUrl] = useState('');

  // Update url state when modal opens or window location changes
  useEffect(() => {
    if (isOpen && typeof window !== 'undefined') {
      setUrl(window.location.href);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-espresso/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative bg-warm-white rounded-3xl p-8 shadow-2xl max-w-sm w-full border border-latte/30">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-mocha hover:bg-latte/20 rounded-full transition-colors"
        >
          <X size={24} />
        </button>

        <div className="text-center space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-serif font-bold text-espresso">Scan & Menu</h3>
            <p className="text-mocha text-sm">Scanner pour voir le menu</p>
          </div>

          <div className="bg-white p-4 rounded-xl shadow-inner border border-latte/20 inline-block">
            {/* The QR Code now uses the editable 'url' state */}
            <QRCode 
              value={url || 'https://chezdaly.com'} 
              size={200}
              style={{ height: "auto", maxWidth: "100%", width: "100%" }}
              viewBox={`0 0 256 256`}
              fgColor="#432818" // Espresso color
              level="M"
            />
          </div>

          {/* Manual URL Input */}
          <div className="space-y-2 text-left">
            <label className="text-xs font-bold text-mocha uppercase tracking-wider ml-1">
              Lien du QR Code
            </label>
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-mocha/50">
                    <LinkIcon size={14} />
                </div>
                <input 
                    type="text" 
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-white border border-latte/30 rounded-lg text-sm text-espresso focus:outline-none focus:ring-2 focus:ring-caramel/50 shadow-sm transition-shadow"
                    placeholder="https://..."
                />
            </div>
             <p className="text-[10px] text-mocha/60 leading-tight px-1">
                Modifiez ce lien pour générer le code de votre futur site ou de votre IP locale.
            </p>
          </div>

          <p className="text-xs text-mocha/70 italic pt-2">
            Chez Daly - Pause & Enjoy
          </p>
        </div>
      </div>
    </div>
  );
};

export default QRCodeModal;