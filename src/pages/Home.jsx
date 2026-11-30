import { useCallback, useState } from 'react';
import Hero from '../components/apple/Hero';
import ProofBand from '../components/apple/ProofBand';
import Statement from '../components/apple/Statement';
import FeaturedWork from '../components/apple/FeaturedWork';
import ProjectExplorer from '../components/apple/ProjectExplorer';
import Capabilities from '../components/apple/Capabilities';
import Toolkit from '../components/apple/Toolkit';
import Journey from '../components/apple/Journey';
import Credentials from '../components/apple/Credentials';
import StudioSection from '../components/StudioSection';
import ContactCTA from '../components/apple/ContactCTA';
import Intro from '../components/apple/motion/Intro';
import TypeRows from '../components/apple/motion/TypeRows';
import useSpotlight from '../components/apple/useSpotlight';

const TYPE_ROWS = [
  ['AI agents', 'Voice', 'Fintech', 'Data & BI', 'Full-stack', 'Cloud'],
  ['Healthcare', 'Legal', 'Travel', 'Hospitality', 'Retail', 'SaaS'],
];

const Home = () => {
  useSpotlight();
  const [ready, setReady] = useState(false);
  const handleIntroDone = useCallback(() => setReady(true), []);

  return (
    <div id="home" className="apple a-grain overflow-x-clip">
      <Intro onDone={handleIntroDone} />
      <Hero ready={ready} />
      <ProofBand />
      <Statement />
      <FeaturedWork />
      <ProjectExplorer />
      <TypeRows rows={TYPE_ROWS} label="What I build and the industries I build for" />
      <Capabilities />
      <Toolkit />
      <Journey />
      <Credentials />
      <StudioSection />
      <ContactCTA />
    </div>
  );
};

export default Home;
