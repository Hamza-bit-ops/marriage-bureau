import { Paper, Stack, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';
import { staticLegalPaperSx, staticHeroPaddingSx } from '../theme/staticPageSx';

export function TermsPage() {
  return (
    <AppShell>
      <PageMeta title="Terms & Conditions" description="Review the user agreement and platform terms." />
      <PageTransition>
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ width: '100%' }}>
          <Paper elevation={0} sx={{ ...staticLegalPaperSx, ...staticHeroPaddingSx }}>
            <Typography component="h1" variant="h4" className="font-bold mb-3" sx={{ fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' } }}>
              Terms & Conditions
            </Typography>
            <Typography className="text-slate-300 mb-3">
              Users are responsible for accurate profile information and respectful communication.
            </Typography>
            <Typography className="text-slate-300 mb-3">
              Platform rules prohibit fake profiles, abuse, harassment, and misuse of messaging features.
            </Typography>
            <Typography className="text-slate-300 mb-3">
              Accounts violating policy may be suspended or permanently restricted.
            </Typography>
            <Typography className="text-slate-300">
              By using this platform, you agree to the terms, moderation policies, and legal compliance requirements.
            </Typography>
          </Paper>
        </Stack>
      </PageTransition>
    </AppShell>
  );
}
