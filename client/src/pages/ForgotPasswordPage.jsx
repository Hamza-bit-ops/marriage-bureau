import { Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { api } from '../services/api';

const schema = yup.object({ email: yup.string().email().required() });

export function ForgotPasswordPage() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = handleSubmit(async ({ email }) => {
    try {
      await api.post('/api/auth/forgot-password', { email });
      toast.success('If that email exists, a code was sent (mock). Check server console.');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Request failed');
    }
  });

  return (
    <AppShell>
      <div className="max-w-md mx-auto">
        <Paper className="p-6" sx={{ background: 'rgba(255,255,255,0.05)' }}>
          <Stack spacing={2}>
            <Typography variant="h5" className="font-semibold">
              Forgot password
            </Typography>
            <Typography variant="body2" className="text-slate-300">
              This is a mock email flow. The reset code is printed in the server console.
            </Typography>
            <TextField
              label="Email"
              {...register('email')}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
              fullWidth
            />
            <Button onClick={onSubmit} variant="contained" size="large" disabled={isSubmitting}>
              {isSubmitting ? 'Sending…' : 'Send reset code'}
            </Button>
          </Stack>
        </Paper>
      </div>
    </AppShell>
  );
}

