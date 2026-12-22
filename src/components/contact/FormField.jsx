import { cloneElement, useId } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const inputClass = (hasError) =>
  `w-full rounded-2xl border bg-white/[0.04] px-4 py-3.5 text-[16px] leading-snug text-white outline-none transition-[border-color,background-color,box-shadow] duration-200 placeholder:text-[#6e6e73] focus:bg-white/[0.07] focus:shadow-[0_0_0_4px_rgba(41,151,255,0.14)] ${
    hasError ? 'border-[#ff6482]/70 focus:border-[#ff6482]' : 'border-white/10 focus:border-[#2997ff]/70'
  }`;

/**
 * A labelled input with an error line underneath. The error is tied to the input with
 * aria-describedby, so screen readers read it with the field.
 */
const FormField = ({ label, hint, error, children, aside }) => {
  const id = useId();
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errorId : null, hint ? hintId : null].filter(Boolean).join(' ') || undefined;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-[13px] font-medium text-[var(--a-soft)]">
          {label}
        </label>
        {aside}
      </div>
      {cloneElement(children, {
        id,
        'aria-invalid': error ? 'true' : undefined,
        'aria-describedby': describedBy,
        className: `${inputClass(Boolean(error))} ${children.props.className ?? ''}`,
      })}
      {hint && (
        <p id={hintId} className="sr-only">
          {hint}
        </p>
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errorId}
            key="error"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden text-[13px] text-[#ff6482]"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FormField;
