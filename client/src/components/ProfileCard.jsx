import { Button, Chip, Paper, Stack, Typography } from '@mui/material';

export function ProfileCard({ profile, onInterest }) {
  const apiBase = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
  const photoUrl = profile.photo?.startsWith('/') ? `${apiBase}${profile.photo}` : profile.photo;

  return (
    <Paper className="p-4 hover:translate-y-[-1px] transition-all duration-200" sx={{ background: 'rgba(255,255,255,0.05)' }}>
      <Stack spacing={1.2}>
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl bg-white/10 overflow-hidden flex items-center justify-center">
            {profile.photo ? (
              // eslint-disable-next-line jsx-a11y/img-redundant-alt
              <img src={photoUrl} alt="photo" className="h-full w-full object-cover" />
            ) : (
              <span className="text-sm text-slate-300">No photo</span>
            )}
          </div>
          <div className="min-w-0">
            <Typography className="font-semibold truncate">{profile.fullName}</Typography>
            <Typography variant="body2" className="text-slate-300 truncate">
              {profile.location} • {profile.education}
            </Typography>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Chip size="small" label={`${profile.age} yrs`} className="text-slate-200 border-white/15" variant="outlined" />
          <Chip size="small" label={profile.gender} className="text-slate-200 border-white/15" variant="outlined" />
          <Chip size="small" label={profile.religion} className="text-slate-200 border-white/15" variant="outlined" />
          <Chip size="small" label={profile.occupation} className="text-slate-200 border-white/15" variant="outlined" />
        </div>

        <Button variant="contained" onClick={() => onInterest?.(profile)} size="small">
          Send Interest
        </Button>
      </Stack>
    </Paper>
  );
}

