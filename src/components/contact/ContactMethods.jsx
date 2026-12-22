import { useState } from 'react';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import { portfolioData } from '../../data/portfolio';

const MailIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect width="20" height="16" x="2" y="4" rx="3" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const WhatsAppIcon = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12.05 0C5.5 0 .16 5.33.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45c6.55 0 11.89-5.34 11.89-11.9C23.94 5.33 18.6 0 12.05 0Zm0 21.79a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.27c0-5.45 4.44-9.88 9.89-9.88 5.45 0 9.88 4.43 9.88 9.88 0 5.45-4.43 9.9-9.89 9.9Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.08-.3-.15-1.26-.47-2.39-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.91-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.42.25-.69.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35Z" />
  </svg>
);

const CopyButton = ({ text, label }) => {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      className={`relative z-10 min-h-11 shrink-0 cursor-pointer rounded-full border px-4 text-[13px] font-medium transition active:scale-95 ${
        copied ? 'border-[#30d158]/40 bg-[#30d158]/10 text-[#30d158]' : 'border-white/15 bg-white/[0.05] text-[var(--a-soft)] hover:text-white'
      }`}
    >
      <span aria-hidden="true">{copied ? 'Copied ✓' : 'Copy'}</span>
    </button>
  );
};

// The icon and text form one link that fills the tile; the optional action (Copy) sits
// beside it as its own button, so no button is nested inside a link.
const Method = ({ href, Icon, color, label, value, note, action }) => (
  <div
    className="a-tile a-spot group flex items-stretch gap-3 pr-4 transition hover:-translate-y-0.5 sm:pr-5"
    style={{ '--spot': `${color}26`, '--edge': color }}
  >
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      className="flex min-w-0 flex-1 items-center gap-4 py-4 pl-4 no-underline sm:py-5 sm:pl-5"
    >
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-white/10 transition group-hover:scale-105"
        style={{ background: `${color}1f`, color }}
        aria-hidden="true"
      >
        <Icon className="h-5 w-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-[13px] text-[var(--a-muted)]">{label} · {note}</span>
        <span className="block text-[16px] font-semibold tracking-[-0.015em] text-white [overflow-wrap:anywhere]">{value}</span>
      </span>
    </a>
    <span className="flex items-center">
      {action ?? <span className="text-[var(--a-muted)] transition group-hover:translate-x-0.5 group-hover:text-white" aria-hidden="true">›</span>}
    </span>
  </div>
);

const ContactMethods = ({ email }) => (
  <div className="grid gap-3">
    <Method href={`mailto:${email}`} Icon={MailIcon} color="#2997ff" label="Email" note="best for detail" value={email} action={<CopyButton text={email} label="email address" />} />
    <Method href="https://wa.me/917976989699" Icon={WhatsAppIcon} color="#30d158" label="WhatsApp" note="quickest" value="+91 79769 89699" />
    <Method href={portfolioData.linkedin} Icon={LinkedInIcon} color="#0a84ff" label="LinkedIn" note="professional" value="in/chaitanya-khurana10" />
    <Method href="https://github.com/CHAITANYA-2002" Icon={GitHubIcon} color="#f5f5f7" label="GitHub" note="the code" value="CHAITANYA-2002" />
  </div>
);

export default ContactMethods;
