import { Grid, Paper, Stack, Typography, Avatar } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';
import {
  staticHeroPaperSx,
  staticHeroPaddingSx,
  staticHeroTitleSx,
  staticHeroSubtitleSx,
  staticSurfacePaperSx,
} from '../theme/staticPageSx';

const team = [
  { name: 'Ayesha Noor', role: 'Product Lead' },
  { name: 'Hamza Malik', role: 'Engineering Lead' },
  { name: 'Sana Ali', role: 'Customer Success' },
];

export function AboutPage() {
  return (
    <AppShell>
      <PageMeta title="About Us" description="Learn about our mission, vision, and trusted matchmaking platform." />
      <PageTransition>
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ width: '100%' }}>
          <Paper elevation={0} sx={{ ...staticHeroPaperSx, ...staticHeroPaddingSx }}>
            <Typography component="h1" sx={staticHeroTitleSx}>
              About Us
            </Typography>
            <Typography sx={staticHeroSubtitleSx}>
              Online Marriage Bureau Management System is built to make matchmaking safe, transparent, and modern for families.
            </Typography>
          </Paper>

          <Grid container spacing={{ xs: 2, sm: 2.5 }}>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} className="h-full" sx={{ ...staticSurfacePaperSx, p: { xs: 2.5, sm: 3 } }}>
                <Typography variant="h6" className="font-semibold mb-2">Mission</Typography>
                <Typography className="text-slate-300">Provide a secure and trusted digital ecosystem where genuine profiles connect with confidence.</Typography>
              </Paper>
            </Grid>
            <Grid item xs={12} md={6}>
              <Paper elevation={0} className="h-full" sx={{ ...staticSurfacePaperSx, p: { xs: 2.5, sm: 3 } }}>
                <Typography variant="h6" className="font-semibold mb-2">Vision</Typography>
                <Typography className="text-slate-300">Become the most reliable and technology-first matchmaking platform in the region.</Typography>
              </Paper>
            </Grid>
          </Grid>

          <Paper elevation={0} sx={{ ...staticSurfacePaperSx, p: { xs: 2.5, sm: 3 } }}>
            <Typography variant="h6" className="font-semibold mb-2">Why Choose Us</Typography>
            <ul className="list-disc pl-5 text-slate-300 space-y-1">
              <li>Secure authentication and role-based access</li>
              <li>Fast profile discovery with smart filters</li>
              <li>Trusted profile approval workflow</li>
            </ul>
          </Paper>

          <Paper elevation={0} sx={{ ...staticSurfacePaperSx, p: { xs: 2.5, sm: 3 } }}>
            <Typography variant="h6" className="font-semibold mb-4">Our Team</Typography>
            <Grid container spacing={{ xs: 2, sm: 2.5 }}>
              {team.map((member) => (
                <Grid item xs={12} sm={4} key={member.name}>
                  <Paper elevation={0} className="text-center h-full" sx={{ background: 'rgba(2,6,23,0.35)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 3, p: { xs: 2.5, sm: 3 } }}>
                    <Avatar sx={{ mx: 'auto', mb: 1.5 }}>{member.name.slice(0, 1)}</Avatar>
                    <Typography className="font-semibold">{member.name}</Typography>
                    <Typography variant="body2" className="text-slate-300">{member.role}</Typography>
                  </Paper>
                </Grid>
              ))}
            </Grid>
          </Paper>
        </Stack>
      </PageTransition>
    </AppShell>
  );
}
