import { Paper, Skeleton, Stack, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import { ProfileForm } from '../components/ProfileForm';
import { useAuth } from '../context/AuthContext';
import { InterestsPanel } from '../components/InterestsPanel';

export function DashboardPage() {
  const { user } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const { data } = await api.get('/api/profiles/me');
      setProfile(data.profile);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load profile');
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
        <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <Typography variant="h5" className="font-semibold">
            Welcome, {user?.name}
          </Typography>
          <Typography variant="body2" className="text-slate-300 mt-1">
            Profile status:{' '}
            <span className="font-semibold text-white">
              {profile?.approvalStatus || 'Not created'}
            </span>
          </Typography>
        </Paper>

        {loading ? (
          <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
            <Stack spacing={1.2}>
              <Skeleton variant="rounded" height={40} />
              <Skeleton variant="rounded" height={40} />
              <Skeleton variant="rounded" height={180} />
            </Stack>
          </Paper>
        ) : (
          <ProfileForm initialProfile={profile} onSaved={(p) => setProfile(p)} />
        )}

        <InterestsPanel />
      </Stack>
    </AppShell>
  );
}

