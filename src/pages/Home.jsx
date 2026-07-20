import Hero from '../sections/Hero';
import Signals from '../sections/Signals';
import Work from '../sections/Work';
import Journey from '../sections/Journey';
import Skills from '../sections/Skills';
import Research from '../sections/Research';
import Credentials from '../sections/Credentials';
import ContactCTA from '../sections/ContactCTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Signals />
      <Work />
      <Journey />
      <Skills />
      <Research />
      <Credentials />
      <ContactCTA />
    </>
  );
}
