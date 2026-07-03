import { Button, Chip, MenuItem, Paper, Skeleton, Stack, Table, TableBody, TableCell, TableHead, TableRow, TableContainer, TextField, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { AppShell } from '../../components/AppShell';
import { api } from '../../services/api';

const FILTERS = ['pending', 'active', 'rejected'];

export function AdminProfilesPage() {
  const [profiles, setProfiles] = useState([]);
  const [filter, setFilter] = useState('pending');
  const [loading, setLoading] = useState(true);

  async function load(status = filter) {
    try {
      setLoading(true);
      const { data } = await api.get('/api/admin/profiles', { params: { status, limit: 200 } });
      setProfiles(data.items || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load profiles');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(filter);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  async function moderate(profileId, status) {
    const previous = profiles;
    setProfiles((curr) => curr.map((p) => (p._id === profileId ? { ...p, approvalStatus: status } : p)));
    try {
      await api.put(`/api/admin/approve-profile/${profileId}`, { status });
      toast.success(`Profile ${status}`);
      if (filter === 'pending') {
        setProfiles((curr) => curr.filter((p) => p._id !== profileId));
      }
    } catch (e) {
      setProfiles(previous);
      toast.error(e?.response?.data?.message || 'Action failed');
    }
  }

  const visible = useMemo(() => profiles.filter((p) => p.approvalStatus === filter), [profiles, filter]);

  return (
    <AppShell>
      <Stack spacing={3}>
        <Typography variant="h5" className="font-semibold">
          Admin Profile Approvals
        </Typography>

        <Paper className="p-4" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems={{ sm: 'center' }}>
            <TextField select label="Filter" value={filter} onChange={(e) => setFilter(e.target.value)} sx={{ minWidth: { xs: '100%', sm: 220 }, maxWidth: 260 }}>
              {FILTERS.map((s) => (
                <MenuItem key={s} value={s}>
                  {s[0].toUpperCase() + s.slice(1)}
                </MenuItem>
              ))}
            </TextField>
            <Button variant="outlined" color="inherit" onClick={() => load(filter)}>
              Refresh
            </Button>
          </Stack>
        </Paper>

        <Paper className="p-2" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          {loading ? (
            <Stack spacing={1.5} className="p-3">
              <Skeleton variant="rounded" height={44} />
              <Skeleton variant="rounded" height={44} />
              <Skeleton variant="rounded" height={44} />
            </Stack>
          ) : visible.length === 0 ? (
            <Typography className="text-slate-300 p-4">No profiles found for this filter.</Typography>
          ) : (
            <TableContainer sx={{ overflowX: 'auto' }}>
            <Table sx={{ minWidth: 650 }}>
              <TableHead>
                <TableRow>
                  <TableCell>Name</TableCell>
                  <TableCell>Age</TableCell>
                  <TableCell>Location</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="right">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {visible.map((p) => (
                  <TableRow key={p._id} hover>
                    <TableCell>{p.fullName}</TableCell>
                    <TableCell>{p.age}</TableCell>
                    <TableCell>{p.location}</TableCell>
                    <TableCell>
                      <Chip size="small" label={p.approvalStatus} />
                    </TableCell>
                    <TableCell align="right">
                      <Stack direction="row" spacing={1} justifyContent="flex-end">
                        <Button size="small" variant="contained" onClick={() => moderate(p._id, 'active')}>
                          Approve
                        </Button>
                        <Button size="small" variant="outlined" color="inherit" onClick={() => moderate(p._id, 'rejected')}>
                          Reject
                        </Button>
                      </Stack>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            </TableContainer>
          )}
        </Paper>
      </Stack>
    </AppShell>
  );
}
