import { Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';
import { AppShell } from '../components/AppShell';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function ChatPage() {
  const { user } = useAuth();
  const socket = useMemo(() => io(import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'), []);

  const [otherUserId, setOtherUserId] = useState('');
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    if (!user?.id) return;
    socket.emit('join', user.id);
    socket.on('message:new', () => {
      if (otherUserId) load();
    });
    return () => {
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, otherUserId]);

  async function load() {
    if (!otherUserId) return;
    try {
      const { data } = await api.get(`/api/messages/${otherUserId}`);
      setItems(data.items || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load messages');
    }
  }

  async function send() {
    const msg = text.trim();
    if (!msg || !otherUserId) return;
    try {
      await api.post('/api/messages/send', { receiverId: otherUserId, messageText: msg });
      setText('');
      await load();
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Send failed');
    }
  }

  return (
    <AppShell>
      <Stack spacing={3}>
        <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <Typography variant="h5" className="font-semibold">
            Chat
          </Typography>
          <Typography variant="body2" className="text-slate-300 mt-1">
            For demo, paste another userId (from MongoDB or admin list) to load the conversation.
          </Typography>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} className="mt-3">
            <TextField
              label="Other userId"
              value={otherUserId}
              onChange={(e) => setOtherUserId(e.target.value)}
              fullWidth
            />
            <Button variant="contained" onClick={load}>
              Load
            </Button>
          </Stack>
        </Paper>

        <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <div className="h-[360px] overflow-auto space-y-2 pr-2">
            {items.map((m) => {
              const mine = String(m.senderId) === String(user?.id);
              return (
                <div key={m._id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[75%] rounded-2xl px-4 py-2 ${mine ? 'bg-violet-600/80' : 'bg-white/10'}`}>
                    <div className="text-sm">{m.messageText}</div>
                    <div className="text-xs text-slate-200/80 mt-1">
                      {new Date(m.timestamp || m.createdAt).toLocaleString()}
                    </div>
                  </div>
                </div>
              );
            })}
            {items.length === 0 && <Typography className="text-slate-300">No messages yet.</Typography>}
          </div>

          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} className="mt-4">
            <TextField
              label="Message"
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') send();
              }}
              fullWidth
            />
            <Button variant="contained" onClick={send}>
              Send
            </Button>
          </Stack>
        </Paper>
      </Stack>
    </AppShell>
  );
}

