import Header from '@/components/Header';
import Footer from '@/components/contact/Footer';
import Symbols from '@/components/ui/Symbols';
import Work from '@/components/work/Work';
import { ProjectProvider } from '@/components/work/ProjectProvider';

export default function Page() {
  return (
    <>
      <Symbols />
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-10 focus:bg-white focus:px-4 focus:py-2"
        href="#work"
      >
        Skip to projects
      </a>
      <Header />
      <main>
        <ProjectProvider>
          <Work />
        </ProjectProvider>
      </main>
      <Footer />
    </>
  );
}
