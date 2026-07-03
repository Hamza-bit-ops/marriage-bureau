import { Button, Grid, Paper, Stack, TextField, Typography } from '@mui/material';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { AppShell } from '../components/AppShell';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';
import {
  staticHeroPaperSx,
  staticHeroPaddingSx,
  staticHeroTitleSx,
  staticHeroSubtitleSx,
  staticSurfacePaperSx,
} from '../theme/staticPageSx';

const schema = yup.object({
  name: yup.string().min(2).required('Name is required'),
  email: yup.string().email().required('Email is required'),
  message: yup.string().min(10).required('Message is required'),
});

export function ContactPage() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = handleSubmit(async () => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    toast.success('Message sent successfully!');
    reset();
  });

  return (
    <AppShell>
      <PageMeta title="Contact Us" description="Get in touch with our team for support or inquiries." />
      <PageTransition>
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ width: '100%' }}>
          <Paper elevation={0} sx={{ ...staticHeroPaperSx, ...staticHeroPaddingSx }}>
            <Typography component="h1" sx={staticHeroTitleSx}>
              Contact Us
            </Typography>
            <Typography sx={staticHeroSubtitleSx}>We would love to hear from you.</Typography>
          </Paper>

          <Grid container spacing={{ xs: 2, sm: 2.5 }}>
            <Grid item xs={12} md={7}>
              <Paper elevation={0} sx={{ ...staticSurfacePaperSx, p: { xs: 2.5, sm: 3 } }}>
                <Stack spacing={2}>
                  <TextField label="Name" {...register('name')} error={Boolean(errors.name)} helperText={errors.name?.message} />
                  <TextField label="Email" {...register('email')} error={Boolean(errors.email)} helperText={errors.email?.message} />
                  <TextField
                    label="Message"
                    multiline
                    minRows={5}
                    {...register('message')}
                    error={Boolean(errors.message)}
                    helperText={errors.message?.message}
                  />
                  <Button onClick={onSubmit} variant="contained" disabled={isSubmitting}>
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </Stack>
              </Paper>
            </Grid>
            <Grid item xs={12} md={5}>
              <Paper elevation={0} className="h-full" sx={{ ...staticSurfacePaperSx, p: { xs: 2.5, sm: 3 } }}>
                <Typography variant="h6" className="font-semibold mb-2">Company Info</Typography>
                <Stack spacing={1.5}>
                  <Typography className="text-slate-300">Email: support@marriagebureau.com</Typography>
                  <Typography className="text-slate-300">Phone: +92 300 1234567</Typography>
                  <Typography className="text-slate-300">Address: Shahrah-e-Faisal, Karachi, Pakistan</Typography>
                </Stack>
              </Paper>
            </Grid>
          </Grid>
        </Stack>
      </PageTransition>
    </AppShell>
  );
}
