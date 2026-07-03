import { Button, Paper, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { AppShell } from '../components/AppShell';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';

export function NotFoundPage() {
  return (
    <AppShell>
      <PageMeta title="404 Not Found" description="The page you requested does not exist." />
      <PageTransition>
        <Paper className="p-8 md:p-12 text-center" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <Stack spacing={2} alignItems="center">
            <Typography variant="h2" className="font-bold">404</Typography>
            <Typography variant="h5" className="font-semibold">Page Not Found</Typography>
            <Typography className="text-slate-300 max-w-xl">
              The page you are looking for might have been removed, renamed, or is temporarily unavailable.
            </Typography>
            <Button component={Link} to="/" variant="contained">Back to Home</Button>
          </Stack>
        </Paper>
      </PageTransition>
    </AppShell>
  );
}
