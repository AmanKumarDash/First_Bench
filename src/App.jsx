import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import SiteFooter from './components/SiteFooter.jsx';
import SiteHeader from './components/SiteHeader.jsx';
import SplashScreen from './components/SplashScreen.jsx';
import About from './pages/About.jsx';
import BecomeTutor from './pages/BecomeTutor.jsx';
import Billing from './pages/Billing.jsx';
import Contact from './pages/Contact.jsx';
import FindTutor from './pages/FindTutor.jsx';
import Home from './pages/Home.jsx';
import NotFound from './pages/NotFound.jsx';
import Programs from './pages/Programs.jsx';
import Services from './pages/Services.jsx';

const pageMeta = {
  '/': ['First Bench | Learning Support for Students & Tutors', 'Explore First Bench learning tracks, share your tutoring goals or introduce yourself as an educator in Bhubaneswar.'],
  '/about': ['About First Bench | Our approach to learning', 'Learn about First Bench and our personal, thoughtful approach to learning support.'],
  '/services': ['Educational Services | First Bench', 'Explore home tuition, educator opportunities and simple teaching-fee statements from First Bench.'],
  '/programs': ['Learning Programs | First Bench', 'Explore proposed First Bench learning tracks for school learning, exam preparation and skills or interests.'],
  '/find-tutor': ['Find a Tutor | First Bench', 'Tell First Bench what kind of learning support your student is looking for.'],
  '/become-tutor': ['Become a Tutor | First Bench', 'Introduce yourself to First Bench and share the subjects you teach.'],
  '/billing': ['Teaching Fee Calculator | First Bench', 'Calculate, preview, download and print a teaching-fee statement using the First Bench billing tool.'],
  '/contact': ['Contact First Bench | Bhubaneswar', 'Get in touch with First Bench about learning support or teaching opportunities.'],
};

function RouteEffects() {
  const { pathname } = useLocation();

  useEffect(() => {
    const [title, description] = pageMeta[pathname] || ['Page not found | First Bench', pageMeta['/'][1]];
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <SplashScreen />
      <SiteHeader />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/find-tutor" element={<FindTutor />} />
          <Route path="/become-tutor" element={<BecomeTutor />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <SiteFooter />
    </>
  );
}
