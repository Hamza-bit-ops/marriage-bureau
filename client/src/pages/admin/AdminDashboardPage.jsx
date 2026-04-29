import { Button, Grid, Paper, Stack, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { AppShell } from '../../components/AppShell';
import { api } from '../../services/api';

function Stat({ label, value }) {
  return (
    <Paper className="p-4" sx={{ background: 'rgba(255,255,255,0.05)' }}>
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
  const [pending, setPending] = useState([]);

  async function load() {
    try {
      const [{ data: dash }, { data: profiles }] = await Promise.all([
        api.get('/api/admin/dashboard'),
        api.get('/api/profiles', { params: { limit: 50 } }),
      ]);
      setStats(dash.stats);
      setPending((profiles.items || []).filter((p) => p.approvalStatus === 'Pending Approval'));
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load admin dashboard');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function setApproval(profileId, approvalStatus) {
    try {
      await api.put('/api/admin/approve-profile', { profileId, approvalStatus });
      toast.success(`Profile marked: ${approvalStatus}`);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Action failed');
    }
  }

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
            <Stat label="Pending approvals" value={stats?.pendingApprovals ?? '—'} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Stat label="Active profiles" value={stats?.activeProfiles ?? '—'} />
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Stat label="Messages" value={stats?.messagesCount ?? '—'} />
          </Grid>
        </Grid>

        <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <Typography variant="h6" className="font-semibold">
            Pending Profile Approvals
          </Typography>
          <Typography variant="body2" className="text-slate-300 mt-1">
            Approve to activate profiles for matchmaking.
          </Typography>

          <div className="mt-4 space-y-3">
            {pending.map((p) => (
              <Paper key={p._id} className="p-4" sx={{ background: 'rgba(2,6,23,0.35)' }}>
                <div className="flex flex-col md:flex-row md:items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <Typography className="font-semibold truncate">{p.fullName}</Typography>
                    <Typography variant="body2" className="text-slate-300 truncate">
                      {p.location} • {p.education} • {p.occupation}
                    </Typography>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="contained" onClick={() => setApproval(p._id, 'Active')}>
                      Approve
                    </Button>
                    <Button variant="outlined" color="inherit" onClick={() => setApproval(p._id, 'Inactive')}>
                      Reject
                    </Button>
                  </div>
                </div>
              </Paper>
            ))}
            {pending.length === 0 && <Typography className="text-slate-300">No pending approvals.</Typography>}
          </div>
        </Paper>
      </Stack>
    </AppShell>
  );
}

