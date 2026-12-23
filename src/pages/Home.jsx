import PageTransition from '../components/PageTransition';
import Hero from '../components/Hero';
import StudioIntro from '../components/StudioIntro';
import ProjectGrid from '../components/ProjectGrid';
import Philosophy from '../components/Philosophy';
import Services from '../components/Services';
import StudioSection from '../components/StudioSection';
import Journal from '../components/Journal';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <PageTransition>
      <main>
        <Hero />
        <StudioIntro />
        <ProjectGrid />
        <Philosophy />
        <Services />
        <StudioSection />
        <Journal />
        <Contact />
      </main>
    </PageTransition>
  );
}
