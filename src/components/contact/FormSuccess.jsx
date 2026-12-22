import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Shown in place of the form once the inbox accepts the message. Focus moves to the
// heading so keyboard and screen-reader users land on the confirmation.
const FormSuccess = ({ name, onReset }) => {
  const headingRef = useRef(null);
  useEffect(() => {
    headingRef.current?.focus();
  }, []);
  const firstName = name.trim().split(' ')[0];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="py-10 text-center"
      role="status"
    >
      <svg viewBox="0 0 52 52" className="mx-auto h-16 w-16" aria-hidden="true">
        <motion.circle
          cx="26"
          cy="26"
          r="24"
          fill="none"
          stroke="#30d158"
          strokeWidth="2.5"
          initial={{ pathLength: 0, opacity: 0.2 }}
          animate={{ pathLength: 1, opacity: 0.4 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        />
        <motion.path
          d="M15 27l7 7 15-16"
          fill="none"
          stroke="#30d158"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
        />
      </svg>
      <h3 ref={headingRef} tabIndex={-1} className="mt-6 text-[26px] font-bold tracking-[-0.03em] text-white outline-none">
        Message sent{firstName ? `, ${firstName}` : ''}.
      </h3>
      <p className="a-body mx-auto mt-2 max-w-[34ch] text-[15px]">It’s in my inbox. I’ll get back to you personally.</p>
      <button type="button" onClick={onReset} className="a-link mt-6 cursor-pointer border-0 bg-transparent">
        Send another <span aria-hidden="true">›</span>
      </button>
    </motion.div>
  );
};

export default FormSuccess;
