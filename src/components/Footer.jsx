import { Link } from 'react-router-dom';
import { portfolioData } from '../data/portfolio';

const links = [
  ['Work', '/#work'],
  ['Range', '/#range'],
  ['Journey', '/#journey'],
  ['Experiments', '/experiments'],
  ['CubicTech', 'https://cubictech.pages.dev'],
  ['Contact', '/#contact'],
];

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="a-font bg-black border-t border-white/[0.08] px-[22px] py-8">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-4 text-xs text-[#86868b] md:flex-row md:items-center md:justify-between">
        <p>
          Copyright © {year} {portfolioData.name}. Designed and built by hand.
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {links.map(([label, to]) =>
            to.startsWith('http') ? (
              <a key={to} href={to} target="_blank" rel="noreferrer" className="text-[#86868b] no-underline hover:text-white">
                {label}
              </a>
            ) : (
              <Link key={to} to={to} className="text-[#86868b] no-underline hover:text-white">
                {label}
              </Link>
            ),
          )}
        </nav>
      </div>
    </footer>
  );
};

export default Footer;
