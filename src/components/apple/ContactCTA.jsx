import { portfolioData } from '../../data/portfolio';
import { GitHubIcon, LinkedInIcon } from '../BrandIcons';
import MaskedText from './motion/MaskedText';
import ScrollScene from './motion/ScrollScene';

const LINKEDIN_URL = portfolioData.linkedin;
const GITHUB_URL = portfolioData.github;
const WHATSAPP_URL = 'https://wa.me/917976989699';

const ContactCTA = () => (
  <section id="contact" className="a-section pt-10">
    <div className="a-shell text-center">
      <ScrollScene kind="grow">
        <MaskedText
          className="a-display mx-auto max-w-[12ch]"
          parts={[{ text: 'Let’s build' }, { text: 'what’s next.', className: 'a-grad', keep: true }]}
        />
        <p className="a-lede mx-auto mt-7 max-w-[36ch]">
          Product roles, AI builds and consulting. Based in {portfolioData.location}, working with teams anywhere.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a href={`mailto:${portfolioData.email}`} className="a-btn">Email me</a>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="a-btn a-btn-ghost">
            WhatsApp
          </a>
        </div>
        <div className="mt-10 flex items-center justify-center gap-8">
          <a href={LINKEDIN_URL} target="_blank" rel="noreferrer" className="a-link text-[15px]">
            <LinkedInIcon className="h-4 w-4" /> LinkedIn
          </a>
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="a-link text-[15px]">
            <GitHubIcon className="h-4 w-4" /> GitHub
          </a>
        </div>
      </ScrollScene>
    </div>
  </section>
);

export default ContactCTA;
