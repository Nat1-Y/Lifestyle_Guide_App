import { useState } from 'react';
import { SLOTS } from '../data/options';
import { GoalField, MoodField, SlotField } from './PreferenceFields';

const Onboarding = ({ onComplete }) => {
  const [goal, setGoal] = useState(15);
  const [slot, setSlot] = useState('before-bed');
  const [moods, setMoods] = useState([]);

  const submit = (e) => {
    e.preventDefault();
    onComplete({
      timeAvailable: goal,
      routineSlot: slot,
      moods,
      theme: 'auto',
      reminderTime: SLOTS.find((s) => s.value === slot).time,
    });
  };

  return (
    <main className="mx-auto max-w-xl px-4 py-10 sm:py-16">
      <h1 className="mb-2 text-4xl">MindRead</h1>
      <p className="mb-8 text-muted">
        Read a little every day and keep the ideas that matter. You can change these answers later.
      </p>
      <form onSubmit={submit} className="space-y-8">
        <GoalField value={goal} onChange={setGoal} />
        <SlotField value={slot} onChange={setSlot} />
        <MoodField value={moods} onChange={setMoods} />
        <button type="submit" className="btn btn-main w-full" disabled={!moods.length}>
          {moods.length ? 'Start' : 'Choose at least one topic'}
        </button>
      </form>
    </main>
  );
};

export default Onboarding;
