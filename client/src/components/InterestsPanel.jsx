import { Button, Chip, Paper, Stack, Tab, Tabs, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { api } from '../services/api';

export function InterestsPanel() {
  const [received, setReceived] = useState([]);
  const [sent, setSent] = useState([]);
  const [tab, setTab] = useState(0);

  async function load() {
    try {
      const { data } = await api.get('/api/interests/me');
      setSent(data.sent || []);
      setReceived(data.received || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load interests');
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function respond(interestId, status) {
    try {
      await api.put(`/api/interests/respond/${interestId}`, { status });
      toast.success(`Interest ${status}`);
      load();
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Action failed');
    }
  }

  return (
    <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
      <Stack spacing={2}>
        <Typography variant="h6" className="font-semibold">
          Interests
        </Typography>
        <Tabs value={tab} onChange={(_, value) => setTab(value)}>
          <Tab label={`Incoming Requests (${received.length})`} />
          <Tab label={`Sent Requests (${sent.length})`} />
        </Tabs>

        {tab === 0 && (
          <div className="mt-2 space-y-2">
            {received.map((i) => (
              <Paper key={i._id} className="p-3" sx={{ background: 'rgba(2,6,23,0.35)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <Typography className="text-slate-200 flex-1 min-w-0">
                    From: <span className="font-semibold">{i.senderId?.name || String(i.senderId)}</span>
                  </Typography>
                  <Chip size="small" label={i.status} />
                  {i.status === 'pending' && (
                    <div className="flex gap-2">
                      <Button size="small" variant="contained" onClick={() => respond(i._id, 'accepted')}>
                        Accept
                      </Button>
                      <Button size="small" variant="outlined" color="inherit" onClick={() => respond(i._id, 'rejected')}>
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </Paper>
            ))}
            {received.length === 0 && <Typography className="text-slate-300">No incoming requests yet.</Typography>}
          </div>
        )}

        {tab === 1 && (
          <div className="mt-2 space-y-2">
            {sent.map((i) => (
              <Paper key={i._id} className="p-3" sx={{ background: 'rgba(2,6,23,0.35)' }}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-2">
                  <Typography className="text-slate-200 flex-1 min-w-0">
                    To: <span className="font-semibold">{i.receiverId?.name || String(i.receiverId)}</span>
                  </Typography>
                  <Chip size="small" label={i.status} />
                </div>
              </Paper>
            ))}
            {sent.length === 0 && <Typography className="text-slate-300">No sent requests yet.</Typography>}
          </div>
        )}
      </Stack>
    </Paper>
  );
}

