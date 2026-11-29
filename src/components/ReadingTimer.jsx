import { useState, useEffect, useRef } from 'react';
import { X, Play, Pause, Check, Volume2, VolumeX } from 'lucide-react';
import { saveReadingSession } from '../utils/localStorage';

const ReadingTimer = ({ book, onClose, onComplete }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  // Simple ambient sound generation using Web Audio API
  useEffect(() => {
    if (soundEnabled && !audioRef.current) {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(220, audioContext.currentTime); // A3 note
      gainNode.gain.setValueAtTime(0.05, audioContext.currentTime); // Very low volume
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      oscillator.start();
      
      audioRef.current = { oscillator, audioContext };
    } else if (!soundEnabled && audioRef.current) {
      audioRef.current.oscillator.stop();
      audioRef.current.audioContext.close();
      audioRef.current = null;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.oscillator.stop();
        audioRef.current.audioContext.close();
      }
    };
  }, [soundEnabled]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = () => {
    const session = {
      bookId: book.id,
      bookTitle: book.title,
      minutes: Math.ceil(elapsedSeconds / 60),
      seconds: elapsedSeconds
    };
    
    saveReadingSession(session);
    onComplete(session);
  };

  const progressPercentage = Math.min((elapsedSeconds / (book.timeRequired * 60)) * 100, 100);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-warm-white rounded-xl shadow-2xl max-w-md w-full overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-amber/20 to-sage/20 p-6 relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full hover:bg-white/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <h3 className="text-2xl font-serif text-charcoal mb-1">Reading Session</h3>
          <p className="text-sm text-gray-600">{book.title}</p>
        </div>

        {/* Timer display */}
        <div className="p-8 text-center">
          <div className="relative inline-block mb-6">
            {/* Circular progress */}
            <svg className="w-48 h-48 transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#E5E5E5"
                strokeWidth="8"
                fill="none"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#D4A574"
                strokeWidth="8"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 88}`}
                strokeDashoffset={`${2 * Math.PI * 88 * (1 - progressPercentage / 100)}`}
                className="transition-all duration-300"
                strokeLinecap="round"
              />
            </svg>
            
            {/* Time in center */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-5xl font-bold text-charcoal font-mono">
                {formatTime(elapsedSeconds)}
              </div>
              <div className="text-sm text-gray-600 mt-1">
                Goal: {book.timeRequired} min
              </div>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-amber transition-all duration-300"
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <p className="text-xs text-gray-600 mt-2">
              {Math.ceil(elapsedSeconds / 60)} of {book.timeRequired} minutes
            </p>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-4 mb-6">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="p-4 rounded-full bg-amber text-white hover:bg-amber/90 transition-colors shadow-lg"
            >
              {isRunning ? (
                <Pause className="w-6 h-6" />
              ) : (
                <Play className="w-6 h-6" />
              )}
            </button>

            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-4 rounded-full border-2 transition-colors ${
                soundEnabled
                  ? 'border-sage bg-sage/10 text-sage'
                  : 'border-gray-300 text-gray-600 hover:border-sage/50'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="w-6 h-6" />
              ) : (
                <VolumeX className="w-6 h-6" />
              )}
            </button>
          </div>

          {/* Complete button */}
          <button
            onClick={handleComplete}
            disabled={elapsedSeconds < 60}
            className={`w-full py-3 rounded-lg font-medium transition-all flex items-center justify-center gap-2 ${
              elapsedSeconds >= 60
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            <Check className="w-5 h-5" />
            Mark Session Complete
          </button>
          
          {elapsedSeconds < 60 && (
            <p className="text-xs text-gray-500 mt-2">
              Read for at least 1 minute to track progress
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReadingTimer;
