import { LayoutGroup, motion } from 'framer-motion';
import { CONTACT_INTENTS } from '../../../shared/contactRules';

// "What do you need?" as real radio buttons, styled as pills. Optional: leaving it blank is fine.
const IntentPicker = ({ value, onChange, name = 'intent' }) => (
  <fieldset className="m-0 min-w-0 border-0 p-0">
    <legend className="p-0 text-[13px] font-medium text-[var(--a-soft)]">
      What do you need? <span className="text-[#6e6e73]">(optional)</span>
    </legend>
    <LayoutGroup id={`${name}-pills`}>
      <div className="mt-3 flex flex-wrap gap-2">
        {CONTACT_INTENTS.map((intent) => {
          const selected = value === intent.id;
          return (
            <label key={intent.id} className="relative cursor-pointer">
              <input
                type="radio"
                name={name}
                value={intent.id}
                checked={selected}
                onChange={() => onChange(intent.id)}
                className="peer sr-only"
              />
              <span
                className={`relative flex min-h-11 items-center rounded-full border px-4 text-[14px] transition-colors duration-200 peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#2997ff] active:scale-[0.97] ${
                  selected ? 'border-transparent text-black' : 'border-white/12 text-[var(--a-soft)] hover:border-white/25 hover:text-white'
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId={`${name}-pill`}
                    className="absolute inset-0 rounded-full bg-white"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="relative">{intent.label}</span>
              </span>
            </label>
          );
        })}
      </div>
    </LayoutGroup>
  </fieldset>
);

export default IntentPicker;
