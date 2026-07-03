import { Container } from '@mui/material';
import { Navbar } from './Navbar';
import { Footer } from './Footer';

export function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(1200px_circle_at_20%_0%,rgba(109,40,217,0.35),transparent_45%),radial-gradient(900px_circle_at_80%_10%,rgba(14,165,233,0.35),transparent_50%),linear-gradient(180deg,#0B1020,#070A14)] text-slate-100">
      <Navbar />
      <Container maxWidth="xl" className="py-5 md:py-9 px-3 sm:px-4 md:px-6">
        {children}
      </Container>
      <Footer />
    </div>
  );
}

