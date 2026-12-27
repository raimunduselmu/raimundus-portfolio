import { useEffect, useRef, useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { TechStackSection } from './components/sections/TechStackSection';
import { AboutSection } from './components/sections/AboutSection';
import { ContactSection } from './components/sections/ContactSection';
import { Toast } from './components/ui/Toast';
import { profileData } from './data/profile';
import { projectsData } from './data/projects';
import { techStackData } from './data/techStack';

export function App() {
  const [toastMessage, setToastMessage] = useState('');
  const [toastVisible, setToastVisible] = useState(false);
  const timerRef = useRef<number | null>(null);

  const notify = (message: string) => {
    setToastMessage(message);
    setToastVisible(true);

    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    timerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3000);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen text-[#111111]">
      <Navbar profile={profileData} />

      <main>
        <HeroSection profile={profileData} projectCount={projectsData.length} />
        <ProjectsSection projects={projectsData} />
        <TechStackSection groups={techStackData} />
        <AboutSection profile={profileData} />
        <ContactSection profile={profileData} onNotify={notify} />
      </main>

      <Footer profile={profileData} />
      <Toast message={toastMessage} visible={toastVisible} />
    </div>
  );
}

export default App;
