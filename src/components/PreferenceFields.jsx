import { MOODS, SLOTS } from '../data/options';

export const GoalField = ({ value, onChange }) => (
  <fieldset>
    <legend className="label">Daily goal</legend>
    <div className="flex flex-wrap gap-2">
      {[...new Set([5, 10, 15, 20, 30, 45, 60, value])].sort((a, b) => a - b).map((n) => (
        <label key={n} className={`chip ${value === n ? 'chip-on' : ''}`}>
          <input type="radio" name="goal" className="accent-accent" checked={value === n} onChange={() => onChange(n)} />
          {n} min
        </label>
      ))}
    </div>
  </fieldset>
);

export const SlotField = ({ value, onChange }) => (
  <fieldset>
    <legend className="label">When you usually read</legend>
    <div className="flex flex-wrap gap-2">
      {SLOTS.map((s) => (
        <label key={s.value} className={`chip ${value === s.value ? 'chip-on' : ''}`}>
          <input type="radio" name="slot" className="accent-accent" checked={value === s.value} onChange={() => onChange(s.value)} />
          {s.label}
        </label>
      ))}
    </div>
  </fieldset>
);

export const MoodField = ({ value, onChange }) => (
  <fieldset>
    <legend className="label">What you want to read about</legend>
    <div className="flex flex-wrap gap-2">
      {MOODS.map((m) => {
        const on = value.includes(m.value);
        return (
          <label key={m.value} className={`chip ${on ? 'chip-on' : ''}`}>
            <input
              type="checkbox"
              className="accent-accent"
              checked={on}
              onChange={() => onChange(on ? value.filter((v) => v !== m.value) : [...value, m.value])}
            />
            {m.label}
          </label>
        );
      })}
    </div>
  </fieldset>
);
