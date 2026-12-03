import { Navbar } from '@/components/Navbar';
import { UpcomingProjectsSection } from '@/pages/upcoming-projects/components/UpcomingProjectsSection';
import { UpcomingLaunchForm } from '@/pages/upcoming-projects/components/UpcomingLaunchForm';
import { OngoingProjects } from '@/components/OngoingProjects';
import { Footer } from '@/components/Footer';

export default function UpcomingProjectsPage() {
  return (
    <div
      className="upcoming-projects-page"
      style={{ width: '100%', minHeight: '100vh', backgroundColor: '#ffffff' }}
    >
      <Navbar activePage="projects" />
      <main>
        <UpcomingProjectsSection />
        <UpcomingLaunchForm />
        <OngoingProjects />
      </main>
      <Footer />
    </div>
  );
}

