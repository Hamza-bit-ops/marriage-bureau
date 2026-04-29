import { Box, Button, Chip, Grid, Paper, Stack, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { Link } from 'react-router-dom';

const features = [
  { title: 'Verified profiles', desc: 'Approval workflow: Draft → Pending → Active.' },
  { title: 'Smart matchmaking', desc: 'Filter + compatibility suggestions.' },
  { title: 'Secure chat', desc: 'JWT-protected messaging with realtime events.' },
  { title: 'Admin control', desc: 'Approval queue, stats, moderation-ready.' },
];

export function LandingPage() {
  return (
    <AppShell>
      <Grid container spacing={4} alignItems="center">
        <Grid item xs={12} md={7}>
          <Stack spacing={2}>
            <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
              <Chip label="MERN" variant="outlined" className="text-slate-200 border-white/20" />
              <Chip label="JWT Auth" variant="outlined" className="text-slate-200 border-white/20" />
              <Chip label="Admin Dashboard" variant="outlined" className="text-slate-200 border-white/20" />
              <Chip label="Matchmaking + Chat" variant="outlined" className="text-slate-200 border-white/20" />
            </Stack>

            <Typography variant="h3" className="font-semibold leading-tight" sx={{ fontSize: { xs: 34, sm: 44, md: 54 } }}>
              Online Marriage Bureau
              <span className="block text-slate-200">Management System</span>
            </Typography>
            <Typography className="text-slate-300">
              A university-project ready platform with professional UI, scalable backend architecture, MongoDB integration,
              role-based access, profile approvals, interests, and secure messaging.
            </Typography>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              <Button component={Link} to="/register" size="large" variant="contained">
                Get started
              </Button>
              <Button component={Link} to="/login" size="large" variant="outlined" color="inherit">
                Sign in
              </Button>
            </Stack>
          </Stack>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
            <Typography variant="h6" className="font-semibold">
              Featured Modules
            </Typography>
            <Typography className="text-slate-300 mt-1" variant="body2">
              Designed like a real startup product.
            </Typography>

            <Box className="mt-4 grid grid-cols-1 gap-3">
              {features.map((f) => (
                <Paper
                  key={f.title}
                  className="p-4 hover:translate-y-[-1px] transition"
                  sx={{ background: 'rgba(2,6,23,0.35)' }}
                >
                  <Typography className="font-semibold">{f.title}</Typography>
                  <Typography variant="body2" className="text-slate-300 mt-1">
                    {f.desc}
                  </Typography>
                </Paper>
              ))}
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </AppShell>
  );
}

