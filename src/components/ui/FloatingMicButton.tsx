import { useState } from 'react';
import { Mic, MicOff, X } from 'lucide-react';

export default function FloatingMicButton() {
  const [isListening, setIsListening] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    setIsListening(!isListening);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 3000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {showTooltip && (
        <div className="bg-gray-900 text-white text-sm px-4 py-2 rounded-2xl shadow-lg animate-fade-in max-w-48 text-center">
          {isListening ? 'Listening... Speak now' : 'Tap to speak in your language'}
        </div>
      )}

      {isListening && (
        <div className="flex gap-1 items-end h-8 px-3 py-1 bg-white rounded-full shadow-lg border border-pink-100">
          {[1, 2, 3, 4, 5].map((i) => (
            <div
              key={i}
              className="w-1.5 bg-pink-500 rounded-full animate-pulse"
              style={{
                height: `${Math.random() * 20 + 10}px`,
                animationDelay: `${i * 0.1}s`,
              }}
            />
          ))}
        </div>
      )}

      <button
        onClick={handleClick}
        className={`w-16 h-16 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 active:scale-90 ${
          isListening
            ? 'bg-gradient-to-br from-rose-500 to-red-600 shadow-rose-300 scale-110'
            : 'bg-gradient-to-br from-pink-500 to-rose-500 shadow-pink-300 hover:scale-110'
        }`}
        title="Voice Assistant"
      >
        {isListening ? (
          <MicOff className="w-7 h-7 text-white" />
        ) : (
          <Mic className="w-7 h-7 text-white" />
        )}
        {isListening && (
          <span className="absolute inset-0 rounded-full bg-rose-400 animate-ping opacity-40" />
        )}
      </button>
    </div>
  );
}
