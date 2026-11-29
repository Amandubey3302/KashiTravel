import React from 'react';
import { Sparkles } from 'lucide-react';

export default function LoadingSpinner({ text = 'Invoking Divine Blessings...' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-gold-200/50 border-t-maroon-700 animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-4 border-saffron-300/40 border-b-gold-500 animate-spin [animation-duration:1.5s]"></div>
        <div className="absolute inset-0 flex items-center justify-center text-gold-600">
          <Sparkles className="w-5 h-5 animate-pulse" />
        </div>
      </div>
      <p className="mt-4 font-playfair text-maroon-900 font-medium tracking-wide text-sm animate-pulse">
        {text}
      </p>
    </div>
  );
}

