import { useEffect, useState } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ProjectOverview } from './components/ProjectOverview';
import { ResearchPhases } from './components/ResearchPhases';
import { TechStack } from './components/TechStack';
import { InteractiveShowcase } from './components/InteractiveShowcase';
import { ParallaxSection } from './components/ParallaxSection';
import { KeyFindings } from './components/KeyFindings';
import { Timeline } from './components/Timeline';
import { Conclusion } from './components/Conclusion';
import { Footer } from './components/Footer';

export default function App() {
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
    
    // Scroll progress tracker
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (scrollTop / docHeight) * 100;
      setScrollProgress(progress);
    };
    
    // Custom cursor effect (optional enhancement)
    const handleMouseMove = (e: MouseEvent) => {
      const cursor = document.querySelector('.custom-cursor') as HTMLElement;
      if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
      }
    };

    window.addEventListener('scroll', handleScroll);
    document.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="relative bg-black text-white overflow-x-hidden" style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif' }}>
      {/* Navigation */}
      <Navigation />
      
      {/* Custom cursor (optional) */}
      <div className="custom-cursor fixed w-4 h-4 pointer-events-none z-50 mix-blend-difference hidden lg:block">
        <div className="w-full h-full rounded-full bg-white/50 blur-sm" />
      </div>

      {/* Main content */}
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="overview">
          <ProjectOverview />
        </section>
        <section id="research">
          <ResearchPhases />
        </section>
        <section id="tech">
          <TechStack />
          <InteractiveShowcase />
          <ParallaxSection />
        </section>
        <section id="findings">
          <KeyFindings />
        </section>
        <section id="timeline">
          <Timeline />
        </section>
        <Conclusion />
      </main>

      <Footer />

      {/* Scroll progress indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-white/10 z-50">
        <div 
          className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>
    </div>
  );
}