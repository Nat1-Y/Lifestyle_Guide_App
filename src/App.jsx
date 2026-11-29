import { useState, useEffect } from 'react';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import { getUserPreferences, saveUserPreferences } from './utils/localStorage';

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [userPreferences, setUserPreferences] = useState(null);

  useEffect(() => {
    const preferences = getUserPreferences();
    if (preferences) {
      setUserPreferences(preferences);
      setHasCompletedOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = (preferences) => {
    saveUserPreferences(preferences);
    setUserPreferences(preferences);
    setHasCompletedOnboarding(true);
  };

  if (!hasCompletedOnboarding) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return <Dashboard preferences={userPreferences} />;
}

export default App;
