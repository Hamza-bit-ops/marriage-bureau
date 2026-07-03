import { Button, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { AppShell } from '../../components/AppShell';
import { api } from '../../services/api';

function Stat({ label, value }) {
  return (
    <Paper className="p-4 h-full" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
      <Typography variant="body2" className="text-slate-300">
        {label}
      </Typography>
      <Typography variant="h5" className="font-semibold">
        {value}
      </Typography>
    </Paper>
  );
}

export function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [pendingCount, setPendingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  async function load() {
    try {
      setLoading(true);
      const [{ data: dash }, { data: profiles }] = await Promise.all([
        api.get('/api/admin/dashboard'),
        api.get('/api/admin/profiles', { params: { status: 'pending' } }),
      ]);
      setStats(dash.stats);
      setPendingCount((profiles.items || []).length);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load admin dashboard');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <AppShell>
      <Stack spacing={3}>
        <Typography variant="h5" className="font-semibold">
          Admin Dashboard
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <Stat label="Total users" value={stats?.totalUsers ?? '—'} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Stat label="Pending approvals" value={stats?.pendingApprovals ?? pendingCount ?? '—'} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Stat label="Active profiles" value={stats?.activeProfiles ?? '—'} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Stat label="Messages" value={stats?.messagesCount ?? '—'} />
          </Grid>
        </Grid>

        <Paper className="p-4 sm:p-5" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          <Typography variant="h6" className="font-semibold">
            Profile Moderation
          </Typography>
          <Typography variant="body2" className="text-slate-300 mt-1">
            Review pending profiles and approve or reject them from the moderation page.
          </Typography>
          <div className="mt-4 flex flex-wrap items-center gap-3">
            {loading ? <Skeleton variant="rounded" width={180} height={36} /> : <Typography>{pendingCount} pending</Typography>}
            <Button component={Link} to="/admin/profiles" variant="contained">
              Open profile approvals
            </Button>
          </div>
        </Paper>
      </Stack>
    </AppShell>
  );
}

