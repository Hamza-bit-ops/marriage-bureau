import { Button, Grid, Paper, Skeleton, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { AppShell } from '../components/AppShell';
import { ProfileCard } from '../components/ProfileCard';
import { api } from '../services/api';

export function MatchesPage() {
  const [suggested, setSuggested] = useState([]);
  const [results, setResults] = useState([]);
  const [filters, setFilters] = useState({
    minAge: 22,
    maxAge: 32,
    location: '',
    education: '',
    religion: '',
    occupation: '',
  });
  const [loading, setLoading] = useState(false);

  async function loadSuggested() {
    try {
      const { data } = await api.get('/api/profiles/suggested');
      setSuggested((data.items || []).map((x) => x.profile));
    } catch (e) {
      setSuggested([]);
    }
  }

  async function search() {
    setLoading(true);
    try {
      const { data } = await api.get('/api/profiles/search', { params: filters });
      setResults(data.items || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Search failed');
    } finally {
      setLoading(false);
    }
  }

  async function sendInterest(profile) {
    try {
      await api.post('/api/interests/send', { receiverId: profile.userId || profile.userId?._id || profile.userId });
      toast.success('Interest sent');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to send interest');
    }
  }

  useEffect(() => {
    loadSuggested();
    search();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <AppShell>
      <Stack spacing={3}>
        <Paper className="p-4 sm:p-5" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          <Typography variant="h5" className="font-semibold">
            Find Matches
          </Typography>
          <Typography variant="body2" className="text-slate-300 mt-1">
            Advanced filtering + suggested matches based on your preferences.
          </Typography>

          <Grid container spacing={2} className="mt-1">
            <Grid item xs={6} md={2}>
              <TextField
                label="Min Age"
                type="number"
                fullWidth
                value={filters.minAge}
                onChange={(e) => setFilters({ ...filters, minAge: e.target.value })}
              />
            </Grid>
            <Grid item xs={6} md={2}>
              <TextField
                label="Max Age"
                type="number"
                fullWidth
                value={filters.maxAge}
                onChange={(e) => setFilters({ ...filters, maxAge: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Location"
                fullWidth
                value={filters.location}
                onChange={(e) => setFilters({ ...filters, location: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Education"
                fullWidth
                value={filters.education}
                onChange={(e) => setFilters({ ...filters, education: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Religion"
                fullWidth
                value={filters.religion}
                onChange={(e) => setFilters({ ...filters, religion: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Occupation"
                fullWidth
                value={filters.occupation}
                onChange={(e) => setFilters({ ...filters, occupation: e.target.value })}
              />
            </Grid>
            <Grid item xs={12} md={4} className="flex items-end">
              <Button variant="contained" onClick={search} disabled={loading} fullWidth sx={{ py: 1.6 }}>
                {loading ? 'Searching…' : 'Search'}
              </Button>
            </Grid>
          </Grid>
        </Paper>

        <div>
          <Typography variant="h6" className="font-semibold mb-3">
            Suggested for you
          </Typography>
          <Grid container spacing={2}>
            {suggested.map((p) => (
              <Grid key={p._id} item xs={12} sm={6} md={4}>
                <ProfileCard profile={p} onInterest={sendInterest} />
              </Grid>
            ))}
            {suggested.length === 0 && (
              <Grid item xs={12}>
                <Paper className="p-4" sx={{ background: 'rgba(255,255,255,0.05)' }}>
                  <Typography className="text-slate-300">
                    No suggestions yet. Complete your profile preferences to improve recommendations.
                  </Typography>
                </Paper>
              </Grid>
            )}
          </Grid>
        </div>

        <div>
          <Typography variant="h6" className="font-semibold mb-3">
            Search results
          </Typography>
          <Grid container spacing={2}>
            {loading &&
              Array.from({ length: 3 }).map((_, idx) => (
                <Grid key={`skeleton-${idx}`} item xs={12} sm={6} md={4}>
                  <Paper className="p-4" sx={{ background: 'rgba(255,255,255,0.05)' }}>
                    <Skeleton variant="rounded" height={160} />
                  </Paper>
                </Grid>
              ))}
            {!loading &&
              results.map((p) => (
              <Grid key={p._id} item xs={12} sm={6} md={4}>
                <ProfileCard profile={p} onInterest={sendInterest} />
              </Grid>
              ))}
            {!loading && results.length === 0 && (
              <Grid item xs={12}>
                <Paper className="p-4" sx={{ background: 'rgba(255,255,255,0.05)' }}>
                  <Typography className="text-slate-300">No results found for the current filters.</Typography>
                </Paper>
              </Grid>
            )}
          </Grid>
        </div>
      </Stack>
    </AppShell>
  );
}

