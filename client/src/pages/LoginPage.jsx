import { Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';

const schema = yup.object({
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});

export function LoginPage() {
  const { login } = useAuth();
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const loggedInUser = await login(values.email, values.password);
      nav(loggedInUser?.role === 'admin' ? '/admin/dashboard' : '/dashboard');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Login failed');
    }
  });

  return (
    <AppShell>
      <div className="max-w-md mx-auto w-full">
        <Paper className="p-4 sm:p-6" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          <Stack spacing={2}>
            <Typography variant="h5" className="font-semibold">
              Sign in
            </Typography>
            <Typography variant="body2" className="text-slate-300">
              Use demo: <span className="font-mono">ayesha@demo.com / User@123</span>
            </Typography>

            <TextField
              label="Email"
              {...register('email')}
              error={Boolean(errors.email)}
              helperText={errors.email?.message}
              fullWidth
            />
            <TextField
              label="Password"
              type="password"
              {...register('password')}
              error={Boolean(errors.password)}
              helperText={errors.password?.message}
              fullWidth
            />

            <Button onClick={onSubmit} variant="contained" size="large" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Sign in'}
            </Button>

            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ justifyContent: 'space-between' }}>
              <Typography component={Link} to="/forgot-password" className="text-slate-200 no-underline text-sm">
                Forgot password?
              </Typography>
              <Typography component={Link} to="/register" className="text-slate-200 no-underline text-sm">
                Create account
              </Typography>
            </Stack>
          </Stack>
        </Paper>
      </div>
    </AppShell>
  );
}

