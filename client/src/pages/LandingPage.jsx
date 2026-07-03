import {
  Box, Button, Chip, Container, Grid, Paper, Stack, Typography, Avatar,
} from '@mui/material';
import { AppShell } from '../components/AppShell';
import { Link } from 'react-router-dom';
import {
  VerifiedUser, AutoAwesome, Lock, AdminPanelSettings,
  HowToReg, PersonSearch, Favorite, FormatQuote,
} from '@mui/icons-material';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';

/* ─── DATA ─────────────────────────────────────────── */
const badges = ['MERN Stack', 'JWT Auth', 'Admin Dashboard', 'Socket.io Chat'];

const features = [
  { icon: <VerifiedUser />, title: 'Verified Profiles', desc: 'Draft → Pending → Active approval workflow. Every profile is human-reviewed.', accent: '#a78bfa' },
  { icon: <AutoAwesome />, title: 'Smart Matchmaking', desc: 'Multi-filter search + compatibility scoring engine based on preferences.', accent: '#34d399' },
  { icon: <Lock />, title: 'Secure Messaging', desc: 'JWT-protected Socket.io chat. Only matched users can communicate.', accent: '#fb923c' },
  { icon: <AdminPanelSettings />, title: 'Admin Control', desc: 'Full approval queue, platform stats, and user moderation tools.', accent: '#38bdf8' },
];

const steps = [
  { icon: <HowToReg sx={{ fontSize: 26 }} />, num: '01', title: 'Register', desc: 'Create your account with email and password. JWT token issued on login.' },
  { icon: <PersonSearch sx={{ fontSize: 26 }} />, num: '02', title: 'Build Profile', desc: 'Fill personal, family & preference details. Saved as Draft initially.' },
  { icon: <AutoAwesome sx={{ fontSize: 26 }} />, num: '03', title: 'Get Matched', desc: 'Go live after admin approval. Browse and send interests to compatible profiles.' },
  { icon: <Favorite sx={{ fontSize: 26 }} />, num: '04', title: 'Connect', desc: 'Mutual interest unlocks secure private chat. Families take it forward.' },
];

const services = [
  { icon: '🛡️', title: 'Profile Verification', desc: 'Multi-step admin approval ensures every profile is authentic and safe.' },
  { icon: '🤝', title: 'Compatibility Engine', desc: 'Smart algorithm suggests profiles based on age, city, education, and sect.' },
  { icon: '🔒', title: 'Private Messaging', desc: 'Protected chat accessible only after mutual interest acceptance.' },
  { icon: '📊', title: 'Admin Dashboard', desc: 'Real-time stats, approval queue, and moderation tools for bureau staff.' },
  { icon: '📸', title: 'Photo Profiles', desc: 'Upload and manage profile photos securely with Cloudinary integration.' },
  { icon: '🌐', title: 'Role-Based Access', desc: 'Separate portals for users, bureau staff, and super admins.' },
];

const testimonials = [
  { names: 'Ayesha & Ali', city: 'Lahore', initials: 'AA', color: '#7c3aed', quote: 'We found an instant connection. The process was smooth and we felt safe throughout. Highly recommended for any family.' },
  { names: 'Maria & Imran', city: 'Karachi', initials: 'MI', color: '#0891b2', quote: 'The profiles are well-maintained and verified. Within two months we found the perfect match. Alhamdulillah!' },
  { names: 'Sana & Usman', city: 'Islamabad', initials: 'SU', color: '#059669', quote: 'The admin team was very helpful and the platform felt completely trustworthy. A beautiful experience overall.' },
];

const stats = [
  { num: '12K+', label: 'Profiles Registered' },
  { num: '3,400+', label: 'Successful Matches' },
  { num: '99.8%', label: 'Uptime SLA' },
  { num: '5★', label: 'Supervisor Rating' },
];

const techPills = ['MongoDB', 'Express.js', 'React 18', 'Node.js', 'Socket.io', 'JWT', 'MUI v5', 'Mongoose'];

const G = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@600;700&family=DM+Sans:wght@300;400;500&display=swap');
  @keyframes ringPulse { 0%,100%{opacity:.65;transform:scale(1)} 50%{opacity:1;transform:scale(1.03)} }
`;

/* ─── COMPONENT ─────────────────────────────────────── */
export function LandingPage() {
  return (
    <AppShell>
      <PageMeta title="Home" description="Modern and trusted online marriage bureau management platform." />
      <PageTransition>
      <style>{G}</style>

      {/* ══ HERO ══ */}
      <Box sx={{ background: 'linear-gradient(135deg,#0f0c29 0%,#1a1040 55%,#24243e 100%)', mx: { xs: -1.5, md: -3 }, px: { xs: 2, sm: 3, md: 7 }, pt: { xs: 8, sm: 10, md: 12 }, pb: { xs: 7, md: 10 }, borderRadius: { xs: 3, md: 4 } }}>
        <Container maxWidth="lg" disableGutters>
          <Grid container spacing={{ xs: 4, md: 6 }} alignItems="center" justifyContent="center">
            <Grid item xs={12} md={10} lg={9} sx={{ textAlign: 'center' }}>
              <Typography sx={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#a78bfa', mb: 2 }}>
                University Final Year Project — MERN Stack
              </Typography>
              <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: { xs: 36, sm: 46, md: 54 }, fontWeight: 700, color: '#fff', lineHeight: 1.13, mb: 2.5 }}>
                Online Marriage Bureau
                <Box component="span" sx={{ display: 'block', color: '#c084fc' }}>Management System</Box>
              </Typography>
              <Typography sx={{ fontSize: { xs: 14, sm: 15 }, color: '#b0a8cc', lineHeight: 1.75, mb: 3.5, maxWidth: 560, mx: 'auto' }}>
                A production-grade MERN platform for modern matrimonial services — role-based access, smart matchmaking, profile approvals, and real-time secure messaging.
              </Typography>
              <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap sx={{ mb: 4, justifyContent: 'center' }}>
                {badges.map((b) => (
                  <Chip key={b} label={b} size="small"
                    sx={{ fontSize: 11, fontWeight: 500, border: '1px solid rgba(255,255,255,0.18)', background: 'rgba(255,255,255,0.05)', color: '#c4b8e8' }} />
                ))}
              </Stack>
              <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} alignItems="center" justifyContent="center">
                <Button component={Link} to="/register" size="large"
                  sx={{ background: '#7c3aed', color: '#fff', borderRadius: 2.5, textTransform: 'none', fontWeight: 500, fontSize: 15, px: 4, '&:hover': { background: '#6d28d9' } }}>
                  Create Profile
                </Button>
                <Button component={Link} to="/login" size="large" variant="outlined"
                  sx={{ borderColor: 'rgba(255,255,255,0.25)', color: '#e2d9f3', borderRadius: 2.5, textTransform: 'none', fontSize: 15, px: 4, '&:hover': { background: 'rgba(255,255,255,0.06)' } }}>
                  Sign In
                </Button>
              </Stack>
            </Grid>

            <Grid item xs={12} md={10} lg={8} sx={{ display: 'flex', justifyContent: 'center' }}>
              <Paper elevation={0} sx={{ p: 3.5, width: '100%', maxWidth: 520, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', borderRadius: 4 }}>
                <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: 17, fontWeight: 600, color: '#fff', mb: 0.5, textAlign: 'center' }}>Featured Modules</Typography>
                <Typography sx={{ fontSize: 12, color: '#9e96b5', mb: 2.5, textAlign: 'center' }}>Designed like a real startup product</Typography>
                <Stack spacing={1.5}>
                  {features.map((f) => (
                    <Box key={f.title} sx={{ display: 'flex', gap: 1.5, p: 2, background: 'rgba(15,12,41,0.55)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 3, transition: 'all 0.2s', cursor: 'default', '&:hover': { borderColor: 'rgba(192,132,252,0.35)', transform: 'translateY(-1px)' } }}>
                      <Box sx={{ width: 38, height: 38, borderRadius: 2.5, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: f.accent, background: `${f.accent}22` }}>
                        {f.icon}
                      </Box>
                      <Box>
                        <Typography sx={{ fontSize: 13, fontWeight: 500, color: '#e2d9f3' }}>{f.title}</Typography>
                        <Typography sx={{ fontSize: 12, color: '#9e96b5', mt: 0.3, lineHeight: 1.5 }}>{f.desc}</Typography>
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* ══ STATS ══ */}
      <Box sx={{ background: 'rgba(255,255,255,0.025)', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)', mx: { xs: -1.5, md: -3 }, borderRadius: { xs: 3, md: 4 } }}>
        <Grid container>
          {stats.map((s, i) => (
            <Grid key={s.label} item xs={6} md={3} sx={{ py: { xs: 3, md: 4.5 }, textAlign: 'center', borderRight: { xs: i % 2 === 0 ? '1px solid rgba(255,255,255,0.07)' : 'none', md: i < 3 ? '1px solid rgba(255,255,255,0.07)' : 'none' }, borderBottom: { xs: i < 2 ? '1px solid rgba(255,255,255,0.07)' : 'none', md: 'none' } }}>
              <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: 32, fontWeight: 700, color: '#c084fc' }}>{s.num}</Typography>
              <Typography sx={{ fontSize: 12, color: '#9e96b5', mt: 0.5 }}>{s.label}</Typography>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ══ HOW IT WORKS ══ */}
      <Box sx={{ py: 10 }}>
        <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', mb: 1.5 }}>Simple Process</Typography>
        <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: { xs: 28, md: 36 }, fontWeight: 700, color: '#fff', mb: 1.5 }}>How It Works</Typography>
        <Typography sx={{ fontSize: 15, color: '#b0a8cc', lineHeight: 1.75, maxWidth: 520, mb: 6 }}>
          From registration to a successful rishta — every step is tracked, verified, and secure.
        </Typography>
        <Grid container spacing={2.5}>
          {steps.map((s) => (
            <Grid key={s.num} item xs={12} sm={6} md={3}>
              <Paper elevation={0} sx={{ p: 3.5, height: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3, transition: 'all 0.25s', cursor: 'default', '&:hover': { borderColor: 'rgba(192,132,252,0.35)', transform: 'translateY(-2px)' } }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
                  <Box sx={{ width: 44, height: 44, borderRadius: 2.5, background: 'rgba(124,58,237,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#c084fc' }}>
                    {s.icon}
                  </Box>
                  <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: 28, fontWeight: 700, color: 'rgba(192,132,252,0.22)' }}>{s.num}</Typography>
                </Box>
                <Typography sx={{ fontSize: 14, fontWeight: 500, color: '#e2d9f3', mb: 0.75 }}>{s.title}</Typography>
                <Typography sx={{ fontSize: 13, color: '#9188a8', lineHeight: 1.65 }}>{s.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ══ SERVICES ══ */}
      <Box sx={{ py: 10, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', mb: 1.5 }}>What We Offer</Typography>
        <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: { xs: 28, md: 36 }, fontWeight: 700, color: '#fff', mb: 1.5 }}>Our Services</Typography>
        <Typography sx={{ fontSize: 15, color: '#b0a8cc', lineHeight: 1.75, maxWidth: 520, mb: 6 }}>
          Everything a modern matrimonial bureau needs — built with scalability and privacy in mind.
        </Typography>
        <Grid container spacing={2.5}>
          {services.map((sv) => (
            <Grid key={sv.title} item xs={12} sm={6} md={4}>
              <Paper elevation={0} sx={{ p: 3, height: '100%', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 3, transition: 'all 0.25s', cursor: 'default', '&:hover': { background: 'rgba(124,58,237,0.08)', borderColor: 'rgba(192,132,252,0.3)', transform: 'translateY(-2px)' } }}>
                <Typography sx={{ fontSize: 26, mb: 1.5 }}>{sv.icon}</Typography>
                <Typography sx={{ fontSize: 14, fontWeight: 500, color: '#e2d9f3', mb: 0.75 }}>{sv.title}</Typography>
                <Typography sx={{ fontSize: 13, color: '#9188a8', lineHeight: 1.65 }}>{sv.desc}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ══ ABOUT US ══ */}
      <Box sx={{ py: 10, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Grid container spacing={7} alignItems="center">
          <Grid item xs={12} md={5}>
            <Box sx={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4, height: 380, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 2.5 }}>
              <Box sx={{ position: 'relative', width: 120, height: 120 }}>
                {[0, 14, 28].map((inset, i) => (
                  <Box key={i} sx={{ position: 'absolute', inset, borderRadius: '50%', border: `2px solid rgba(192,132,252,${0.5 - i * 0.12})`, animation: `ringPulse 2.4s ease-in-out ${i * 0.4}s infinite` }} />
                ))}
                <Box sx={{ position: 'absolute', inset: 40, background: 'linear-gradient(135deg,#7c3aed,#a855f7)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>
                  💍
                </Box>
              </Box>
              <Typography sx={{ fontSize: 13, color: '#7c7492', textAlign: 'center', lineHeight: 1.7 }}>
                Built as a professional-grade<br />university capstone project
              </Typography>
              <Stack direction="row" flexWrap="wrap" justifyContent="center" spacing={0.75} useFlexGap sx={{ px: 3 }}>
                {techPills.map((t) => (
                  <Box key={t} sx={{ fontSize: 10, fontWeight: 500, px: 1.5, py: 0.5, borderRadius: 4, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(192,132,252,0.2)', color: '#c084fc' }}>{t}</Box>
                ))}
              </Stack>
            </Box>
          </Grid>

          <Grid item xs={12} md={7}>
            <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', mb: 1.5 }}>About This Project</Typography>
            <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: { xs: 26, md: 32 }, fontWeight: 700, color: '#fff', mb: 2.5, lineHeight: 1.3 }}>
              A Real-World Solution for Pakistan's Matrimonial Market
            </Typography>
            <Typography sx={{ fontSize: 15, color: '#b0a8cc', lineHeight: 1.85, mb: 2 }}>
              RishtaHub was created to <Box component="span" sx={{ color: '#c084fc', fontWeight: 500 }}>digitize and modernize</Box> the traditional marriage bureau model — addressing privacy, verification, and efficiency gaps in existing platforms.
            </Typography>
            <Typography sx={{ fontSize: 15, color: '#b0a8cc', lineHeight: 1.85, mb: 2 }}>
              Built on a <Box component="span" sx={{ color: '#c084fc', fontWeight: 500 }}>full MERN stack</Box> with clear separation of concerns: React frontend, Express REST API, MongoDB database, and Node.js runtime. Every feature is production-ready and demo-deployable.
            </Typography>
            <Typography sx={{ fontSize: 15, color: '#b0a8cc', lineHeight: 1.85, mb: 3 }}>
              Demonstrates real-world engineering: <Box component="span" sx={{ color: '#c084fc', fontWeight: 500 }}>JWT auth, RBAC, approval workflows, real-time communication</Box> — all skills valued in the industry.
            </Typography>
            <Button component={Link} to="/register" size="large"
              sx={{ background: '#7c3aed', color: '#fff', borderRadius: 2.5, textTransform: 'none', fontWeight: 500, px: 4, '&:hover': { background: '#6d28d9' } }}>
              Join the Platform
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* ══ TESTIMONIALS ══ */}
      <Box sx={{ py: 10, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <Typography sx={{ fontSize: 11, fontWeight: 500, letterSpacing: '0.15em', textTransform: 'uppercase', color: '#a78bfa', mb: 1.5 }}>Success Stories</Typography>
        <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: { xs: 28, md: 36 }, fontWeight: 700, color: '#fff', mb: 1.5 }}>What Families Say</Typography>
        <Typography sx={{ fontSize: 15, color: '#b0a8cc', lineHeight: 1.75, maxWidth: 500, mb: 6 }}>
          Real couples who found their life partners through RishtaHub.
        </Typography>
        <Grid container spacing={2.5}>
          {testimonials.map((t) => (
            <Grid key={t.names} item xs={12} md={4}>
              <Paper elevation={0} sx={{ p: 3.5, height: '100%', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3, display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                <FormatQuote sx={{ color: '#7c3aed', fontSize: 32, opacity: 0.7 }} />
                <Typography sx={{ fontSize: 14, color: '#b0a8cc', lineHeight: 1.8, flex: 1 }}>
                  "{t.quote}"
                </Typography>
                <Stack direction="row" alignItems="center" spacing={1.5}>
                  <Avatar sx={{ width: 38, height: 38, background: t.color, fontSize: 13, fontWeight: 600 }}>{t.initials}</Avatar>
                  <Box>
                    <Typography sx={{ fontSize: 13, fontWeight: 500, color: '#e2d9f3' }}>{t.names}</Typography>
                    <Typography sx={{ fontSize: 12, color: '#7c7492' }}>{t.city}</Typography>
                  </Box>
                </Stack>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* ══ CTA BANNER ══ */}
      <Box sx={{ my: 4, p: { xs: 4, md: 7 }, background: 'linear-gradient(135deg,rgba(124,58,237,0.25) 0%,rgba(168,85,247,0.1) 100%)', border: '1px solid rgba(192,132,252,0.2)', borderRadius: 4, textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Typography sx={{ fontFamily: "'Playfair Display',serif", fontSize: { xs: 26, md: 34 }, fontWeight: 700, color: '#fff', mb: 1.5 }}>
          Ready to Find Your Perfect Match?
        </Typography>
        <Typography sx={{ fontSize: 15, color: '#b0a8cc', mb: 4, maxWidth: 480, mx: 'auto' }}>
          Join thousands of families who trust RishtaHub for a safe, verified, and modern rishta experience.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} justifyContent="center" alignItems="center">
          <Button component={Link} to="/register" size="large"
            sx={{ background: '#7c3aed', color: '#fff', borderRadius: 2.5, textTransform: 'none', fontWeight: 500, fontSize: 15, px: 5, '&:hover': { background: '#6d28d9' } }}>
            Get Started — It's Free
          </Button>
          <Button component={Link} to="/login" size="large" variant="outlined"
            sx={{ borderColor: 'rgba(255,255,255,0.25)', color: '#e2d9f3', borderRadius: 2.5, textTransform: 'none', fontSize: 15, px: 4, '&:hover': { background: 'rgba(255,255,255,0.06)' } }}>
            Sign In
          </Button>
        </Stack>
      </Box>

      </PageTransition>
    </AppShell>
  );
}