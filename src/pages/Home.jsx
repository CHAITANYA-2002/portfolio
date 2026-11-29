import Hero from '../components/apple/Hero';
import ProofBand from '../components/apple/ProofBand';
import FeaturedWork from '../components/apple/FeaturedWork';
import MoreWork from '../components/apple/MoreWork';
import Capabilities from '../components/apple/Capabilities';
import Journey from '../components/apple/Journey';
import Credentials from '../components/apple/Credentials';
import StudioSection from '../components/StudioSection';
import ContactCTA from '../components/apple/ContactCTA';

const Home = () => (
  <div id="home" className="apple overflow-hidden">
    <Hero />
    <ProofBand />
    <FeaturedWork />
    <MoreWork />
    <Capabilities />
    <Journey />
    <Credentials />
    <StudioSection />
    <ContactCTA />
  </div>
);

export default Home;
