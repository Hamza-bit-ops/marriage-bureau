import { Paper, Stack, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';
import { staticLegalPaperSx, staticHeroPaddingSx } from '../theme/staticPageSx';

export function PrivacyPage() {
  return (
    <AppShell>
      <PageMeta title="Privacy Policy" description="Understand how we collect, use, and protect user data." />
      <PageTransition>
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ width: '100%' }}>
          <Paper elevation={0} sx={{ ...staticLegalPaperSx, ...staticHeroPaddingSx }}>
            <Typography component="h1" variant="h4" className="font-bold mb-3" sx={{ fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' } }}>
              Privacy Policy
            </Typography>
            <Typography className="text-slate-300 mb-3">
              We collect profile and account data to provide matchmaking services efficiently and securely.
            </Typography>
            <Typography className="text-slate-300 mb-3">
              Your data is used to facilitate profile discovery, authentication, and communication features.
            </Typography>
            <Typography className="text-slate-300 mb-3">
              We do not sell personal data and enforce strict access controls for user privacy protection.
            </Typography>
            <Typography className="text-slate-300">
              Security measures include encrypted authentication, role-based access, and continuous monitoring.
            </Typography>
          </Paper>
        </Stack>
      </PageTransition>
    </AppShell>
  );
}
