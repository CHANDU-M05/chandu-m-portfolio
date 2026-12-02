import { lazy, Suspense } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';

const About = lazy(() => import('./components/About'));
const Expertise = lazy(() => import('./components/Expertise'));
const Skills = lazy(() => import('./components/Skills'));
const Projects = lazy(() => import('./components/Projects'));
const EngineeringDepth = lazy(() => import('./components/EngineeringDepth'));
const Experience = lazy(() => import('./components/Experience'));
const Certifications = lazy(() => import('./components/Certifications'));
const LeadershipEducation = lazy(() => import('./components/LeadershipEducation'));
const ReferPitch = lazy(() => import('./components/ReferPitch'));
const TicTacToe = lazy(() => import('./components/TicTacToe'));
const Contact = lazy(() => import('./components/Contact'));
const Footer = lazy(() => import('./components/Footer'));

const LoadingFallback = () => (
  <div className="min-h-[50vh] flex items-center justify-center">
    <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
  </div>
);

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100001] focus:px-4 focus:py-2 focus:bg-[#050505] focus:text-white focus:border focus:border-[#FF4D6A] focus:rounded-lg focus:font-bold"
        >
          Skip to main content
        </a>
        <CustomCursor />
        <Preloader />
        <Navbar />
        <main id="main">
          <Hero />
          <Suspense fallback={<LoadingFallback />}>
            <About />
            <Expertise />
            <Skills />
            <Projects />
            <EngineeringDepth />
            <Experience />
            <Certifications />
            <LeadershipEducation />
            <ReferPitch />
            <TicTacToe />
            <Contact />
          </Suspense>
        </main>
        <Suspense fallback={null}>
          <Footer />
        </Suspense>
      </div>
    </MotionConfig>
  );
}

export default App;
