import { Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { api } from '../services/api';
import { useNavigate } from 'react-router-dom';

const schema = yup.object({
  email: yup.string().email().required(),
  code: yup.string().required(),
  newPassword: yup.string().min(6).required(),
});

export function ResetPasswordPage() {
  const nav = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await api.post('/api/auth/reset-password', values);
      toast.success('Password updated. Please login.');
      nav('/login');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Reset failed');
    }
  });

  return (
    <AppShell>
      <div className="max-w-md mx-auto">
        <Paper className="p-6" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <Stack spacing={2}>
            <Typography variant="h5" className="font-semibold">
              Reset password
            </Typography>
            <TextField
              label="Email"
              {...register('email')}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
              fullWidth
            />
            <TextField
              label="6-digit code"
              {...register('code')}
              error={Boolean(errors.code)}
              helperText={errors.code?.message}
              fullWidth
            />
            <TextField
              label="New password"
              type="password"
              {...register('newPassword')}
              error={Boolean(errors.newPassword)}
              helperText={errors.newPassword?.message}
              fullWidth
            />
            <Button onClick={onSubmit} variant="contained" size="large" disabled={isSubmitting}>
              {isSubmitting ? 'Updating…' : 'Update password'}
            </Button>
          </Stack>
        </Paper>
      </div>
    </AppShell>
  );
}

