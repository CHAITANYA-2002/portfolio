import Hero from '../components/apple/Hero';
import ProofBand from '../components/apple/ProofBand';
import FeaturedWork from '../components/apple/FeaturedWork';
import ProjectExplorer from '../components/apple/ProjectExplorer';
import Capabilities from '../components/apple/Capabilities';
import Toolkit from '../components/apple/Toolkit';
import Journey from '../components/apple/Journey';
import Credentials from '../components/apple/Credentials';
import StudioSection from '../components/StudioSection';
import ContactCTA from '../components/apple/ContactCTA';
import useSpotlight from '../components/apple/useSpotlight';

const Home = () => {
  useSpotlight();

  return (
    <div id="home" className="apple a-grain overflow-x-clip">
      <Hero />
      <ProofBand />
      <FeaturedWork />
      <ProjectExplorer />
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
