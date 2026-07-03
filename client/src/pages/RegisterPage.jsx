import { Button, Paper, Stack, TextField, Typography } from '@mui/material';
import { AppShell } from '../components/AppShell';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';

const schema = yup.object({
  name: yup.string().min(2).required(),
  email: yup.string().email().required(),
  password: yup.string().min(6).required(),
});

export function RegisterPage() {
  const { register: doRegister } = useAuth();
  const nav = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = handleSubmit(async (values) => {
    try {
      await doRegister(values.name, values.email, values.password);
      nav('/dashboard');
    } catch (e) {
      toast.error(e?.response?.data?.message || 'Registration failed');
    }
  });

  return (
    <AppShell>
      <div className="max-w-md mx-auto w-full">
        <Paper className="p-4 sm:p-6" sx={{ background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
          <Stack spacing={2}>
            <Typography variant="h5" className="font-semibold">
              Create your account
            </Typography>
            <TextField
              label="Full name"
              {...register('name')}
              error={Boolean(errors.name)}
              helperText={errors.name?.message}
              fullWidth
            />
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
              {isSubmitting ? 'Creating…' : 'Create account'}
            </Button>

            <Typography variant="body2" className="text-slate-300">
              Already have an account?{' '}
              <Link to="/login" className="text-slate-100">
                Sign in
              </Link>
            </Typography>
          </Stack>
        </Paper>
      </div>
    </AppShell>
  );
}

