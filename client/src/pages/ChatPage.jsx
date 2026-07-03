import { Button, Chip, Paper, Skeleton, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { io } from 'socket.io-client';
import { AppShell } from '../components/AppShell';
import { api } from '../services/api';
import { useAuth } from '../context/AuthContext';

export function ChatPage() {
  const { user } = useAuth();
  const socket = useMemo(() => io(import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000'), []);

  const [contacts, setContacts] = useState([]);
  const [activeUserId, setActiveUserId] = useState('');
  const [items, setItems] = useState([]);
  const [text, setText] = useState('');
  const [loadingContacts, setLoadingContacts] = useState(true);
  const [loadingChat, setLoadingChat] = useState(false);
  const listRef = useRef(null);

  useEffect(() => {
    if (!user?.id) return;
    socket.emit('join', user.id);
    socket.on('message:new', () => {
      if (activeUserId) loadMessages(activeUserId);
    });
    return () => {
      socket.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id, activeUserId]);

  useEffect(() => {
    if (!listRef.current) return;
    listRef.current.scrollTop = listRef.current.scrollHeight;
  }, [items]);

  useEffect(() => {
    loadContacts();
  }, []);

  async function loadContacts() {
    try {
      setLoadingContacts(true);
      const [{ data: interestData }, { data: conversationData }] = await Promise.all([
        api.get('/api/interests/me'),
        api.get('/api/messages/conversations'),
      ]);
      const accepted = [...(interestData.sent || []), ...(interestData.received || [])].filter((i) => i.status === 'accepted');
      const map = new Map();
      for (const row of accepted) {
        const other = String(row.senderId?._id || row.senderId) === String(user?.id) ? row.receiverId : row.senderId;
        const otherId = String(other?._id || other);
        if (!map.has(otherId)) {
          map.set(otherId, {
            id: otherId,
            name: other?.name || `User ${otherId.slice(-6)}`,
            status: 'accepted',
          });
        }
      }
      for (const convo of conversationData.items || []) {
        const otherId = String(convo._id);
        if (!map.has(otherId)) {
          map.set(otherId, { id: otherId, name: `User ${otherId.slice(-6)}` });
        }
      }
      const parsed = Array.from(map.values());
      setContacts(parsed);
      if (parsed[0] && !activeUserId) {
        setActiveUserId(parsed[0].id);
        loadMessages(parsed[0].id);
      }
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load chats');
    } finally {
      setLoadingContacts(false);
    }
  }

  async function loadMessages(targetUserId = activeUserId) {
    if (!targetUserId) return;
    try {
      setLoadingChat(true);
      const { data } = await api.get(`/api/messages/${targetUserId}`);
      setItems(data.items || []);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Failed to load messages');
    } finally {
      setLoadingChat(false);
    }
  }

  async function send() {
    const msg = text.trim();
    if (!msg || !activeUserId) return;
    try {
      await api.post('/api/messages/send', { receiverId: activeUserId, messageText: msg });
      setText('');
      await loadMessages(activeUserId);
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Send failed');
    }
  }

  return (
    <AppShell>
      <Stack spacing={3}>
        <Typography variant="h5" className="font-semibold">
          Chat
        </Typography>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          <Paper className="p-2 lg:col-span-1" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
            <Typography className="px-2 py-1 font-semibold">Users</Typography>
            <div className="space-y-1">
              {loadingContacts ? (
                <Stack spacing={1} className="p-2">
                  <Skeleton variant="rounded" height={40} />
                  <Skeleton variant="rounded" height={40} />
                </Stack>
              ) : contacts.length === 0 ? (
                <Typography className="text-slate-300 p-2">No chat users yet. Accept an interest first.</Typography>
              ) : (
                contacts.map((c) => (
                  <button
                    type="button"
                    key={c.id}
                    onClick={() => {
                      setActiveUserId(c.id);
                      loadMessages(c.id);
                    }}
                    className={`w-full text-left px-3 py-2 rounded-lg transition ${activeUserId === c.id ? 'bg-violet-600/35' : 'hover:bg-white/10'}`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm">{c.name}</span>
                      {c.status && <Chip size="small" label={c.status} />}
                    </div>
                  </button>
                ))
              )}
            </div>
          </Paper>

          <Paper className="p-3 sm:p-5 lg:col-span-2" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
            <div ref={listRef} className="h-[55vh] min-h-[340px] max-h-[520px] overflow-auto space-y-2 pr-1 sm:pr-2">
              {loadingChat ? (
                <Stack spacing={1.2}>
                  <Skeleton variant="rounded" height={40} />
                  <Skeleton variant="rounded" height={40} />
                  <Skeleton variant="rounded" height={40} />
                </Stack>
              ) : items.length === 0 ? (
                <Typography className="text-slate-300">No messages yet.</Typography>
              ) : (
                items.map((m) => {
                  const mine = String(m.senderId) === String(user?.id);
                  return (
                    <div key={m._id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[88%] sm:max-w-[75%] rounded-2xl px-3 sm:px-4 py-2 transition-all ${mine ? 'bg-violet-600/80' : 'bg-white/10'}`}>
                        <div className="text-sm">{m.messageText}</div>
                        <div className="text-xs text-slate-200/80 mt-1">
                          {new Date(m.timestamp || m.createdAt).toLocaleString()}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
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
              <Button variant="contained" onClick={send} disabled={!activeUserId}>
                Send
              </Button>
            </Stack>
          </Paper>
        </div>
      </Stack>
    </AppShell>
  );
}

