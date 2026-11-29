import { useState } from 'react';
import { Clock, Coffee, Briefcase, Sandwich, Moon, Sparkles, Brain, TrendingUp, Palette, BookOpen, CheckCircle } from 'lucide-react';

const Onboarding = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [preferences, setPreferences] = useState({
    timeAvailable: null,
    routineSlot: null,
    mood: null,
    format: null
  });

  const timeOptions = [
    { value: 5, label: '5 mins', subtitle: 'Quick insights' },
    { value: 15, label: '15 mins', subtitle: 'Deep dive' },
    { value: 30, label: '30+ mins', subtitle: 'Full immersion' }
  ];

  const routineOptions = [
    { value: 'morning-coffee', label: 'Morning Coffee', icon: Coffee },
    { value: 'commute', label: 'Commute', icon: Briefcase },
    { value: 'lunch-break', label: 'Lunch Break', icon: Sandwich },
    { value: 'before-bed', label: 'Before Bed', icon: Moon }
  ];

  const moodOptions = [
    { value: 'focus', label: 'Focus', icon: Brain, color: 'text-blue-600' },
    { value: 'habits', label: 'Habits', icon: CheckCircle, color: 'text-green-600' },
    { value: 'business', label: 'Business', icon: TrendingUp, color: 'text-amber' },
    { value: 'psychology', label: 'Psychology', icon: Sparkles, color: 'text-purple-600' },
    { value: 'creativity', label: 'Creativity', icon: Palette, color: 'text-pink-600' },
    { value: 'fiction', label: 'Fiction', icon: BookOpen, color: 'text-sage' }
  ];

  const formatOptions = [
    { value: 'takeaways', label: 'Quick Key Takeaways', subtitle: 'Get the essence fast' },
    { value: 'full-tracking', label: 'Full Book Tracking', subtitle: 'Deep reading journey' }
  ];

  const handleSelect = (field, value) => {
    setPreferences(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete(preferences);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const isStepValid = () => {
    switch(step) {
      case 1: return preferences.timeAvailable !== null;
      case 2: return preferences.routineSlot !== null;
      case 3: return preferences.mood !== null;
      case 4: return preferences.format !== null;
      default: return false;
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 md:p-8">
      <div className="max-w-2xl w-full">
        {/* Progress bar */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            {[1, 2, 3, 4].map(num => (
              <div
                key={num}
                className={`w-1/4 h-1 rounded-full mx-1 transition-colors ${
                  num <= step ? 'bg-amber' : 'bg-gray-200'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-gray-500 text-center">Step {step} of 4</p>
        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-serif mb-4 text-balance">
            {step === 1 && "How much time do you have?"}
            {step === 2 && "When do you read?"}
            {step === 3 && "What's your vibe today?"}
            {step === 4 && "How do you prefer to learn?"}
          </h1>
          <p className="text-gray-600 text-lg">
            {step === 1 && "We'll match you with the perfect book length"}
            {step === 2 && "Let's fit reading into your daily routine"}
            {step === 3 && "Choose the mood or goal you're exploring"}
            {step === 4 && "Pick your reading style preference"}
          </p>
        </div>

        {/* Step 1: Time Available */}
        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {timeOptions.map(option => (
              <button
                key={option.value}
                onClick={() => handleSelect('timeAvailable', option.value)}
                className={`p-6 rounded-lg border-2 transition-all text-center hover:scale-105 ${
                  preferences.timeAvailable === option.value
                    ? 'border-amber bg-amber/10'
                    : 'border-gray-200 hover:border-amber/50'
                }`}
              >
                <Clock className="w-8 h-8 mx-auto mb-3 text-amber" />
                <div className="text-2xl font-serif mb-1">{option.label}</div>
                <div className="text-sm text-gray-600">{option.subtitle}</div>
              </button>
            ))}
          </div>
        )}

        {/* Step 2: Routine Slot */}
        {step === 2 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {routineOptions.map(option => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => handleSelect('routineSlot', option.value)}
                  className={`p-6 rounded-lg border-2 transition-all flex items-center hover:scale-105 ${
                    preferences.routineSlot === option.value
                      ? 'border-amber bg-amber/10'
                      : 'border-gray-200 hover:border-amber/50'
                  }`}
                >
                  <Icon className="w-8 h-8 mr-4 text-amber" />
                  <span className="text-xl font-serif">{option.label}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 3: Mood/Goal */}
        {step === 3 && (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
            {moodOptions.map(option => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  onClick={() => handleSelect('mood', option.value)}
                  className={`p-6 rounded-lg border-2 transition-all text-center hover:scale-105 ${
                    preferences.mood === option.value
                      ? 'border-amber bg-amber/10'
                      : 'border-gray-200 hover:border-amber/50'
                  }`}
                >
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${option.color}`} />
                  <div className="font-serif">{option.label}</div>
                </button>
              );
            })}
          </div>
        )}

        {/* Step 4: Format */}
        {step === 4 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {formatOptions.map(option => (
              <button
                key={option.value}
                onClick={() => handleSelect('format', option.value)}
                className={`p-6 rounded-lg border-2 transition-all text-center hover:scale-105 ${
                  preferences.format === option.value
                    ? 'border-amber bg-amber/10'
                    : 'border-gray-200 hover:border-amber/50'
                }`}
              >
                <div className="text-xl font-serif mb-2">{option.label}</div>
                <div className="text-sm text-gray-600">{option.subtitle}</div>
              </button>
            ))}
          </div>
        )}

        {/* Navigation buttons */}
        <div className="flex justify-between items-center">
          <button
            onClick={handleBack}
            className={`px-6 py-3 rounded-lg transition-colors ${
              step === 1
                ? 'invisible'
                : 'border border-gray-300 hover:border-gray-400'
            }`}
          >
            Back
          </button>
          
          <button
            onClick={handleNext}
            disabled={!isStepValid()}
            className={`px-8 py-3 rounded-lg font-medium transition-all ${
              isStepValid()
                ? 'bg-amber text-white hover:bg-amber/90'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {step === 4 ? 'Get Started' : 'Continue'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Onboarding;
