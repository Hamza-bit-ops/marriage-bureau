import { Button, Grid, MenuItem, Paper, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import toast from 'react-hot-toast';
import { api } from '../services/api';

const schema = yup.object({
  fullName: yup.string().min(2).required(),
  age: yup.number().min(18).max(80).required(),
  gender: yup.string().oneOf(['Male', 'Female', 'Other']).required(),
  religion: yup.string().required(),
  location: yup.string().required(),
  education: yup.string().required(),
  occupation: yup.string().required(),
  maritalStatus: yup.string().required(),
  familyDetails: yup.string().max(2000).nullable(),
  preferences: yup.object({
    minAge: yup.number().min(18).max(80).optional(),
    maxAge: yup.number().min(18).max(80).optional(),
    religion: yup.string().optional(),
    location: yup.string().optional(),
    education: yup.string().optional(),
    occupation: yup.string().optional(),
  }),
});

export function ProfileForm({ initialProfile, onSaved }) {
  const [photoFile, setPhotoFile] = useState(null);

  const defaultValues = useMemo(
    () => ({
      fullName: initialProfile?.fullName || '',
      age: initialProfile?.age || 22,
      gender: initialProfile?.gender || 'Male',
      religion: initialProfile?.religion || '',
      location: initialProfile?.location || '',
      education: initialProfile?.education || '',
      occupation: initialProfile?.occupation || '',
      maritalStatus: initialProfile?.maritalStatus || 'Single',
      familyDetails: initialProfile?.familyDetails || '',
      preferences: {
        minAge: initialProfile?.preferences?.minAge ?? 18,
        maxAge: initialProfile?.preferences?.maxAge ?? 80,
        religion: initialProfile?.preferences?.religion || '',
        location: initialProfile?.preferences?.location || '',
        education: initialProfile?.preferences?.education || '',
        occupation: initialProfile?.preferences?.occupation || '',
      },
    }),
    [initialProfile]
  );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema), defaultValues });

  useEffect(() => reset(defaultValues), [defaultValues, reset]);

  async function save(values, submit) {
    const fd = new FormData();
    Object.entries(values).forEach(([k, v]) => {
      if (k === 'preferences') return;
      fd.append(k, v ?? '');
    });
    fd.append('preferences', JSON.stringify(values.preferences || {}));
    fd.append('submit', String(Boolean(submit)));
    if (photoFile) fd.append('photo', photoFile);

    const { data } = await api.post('/api/profiles', fd, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    toast.success(submit ? 'Submitted for approval' : 'Saved');
    onSaved?.(data.profile);
  }

  const onSaveDraft = handleSubmit((values) => save(values, false));
  const onSubmitApproval = handleSubmit((values) => save(values, true));

  return (
    <Paper className="p-5" sx={{ background: 'rgba(255,255,255,0.05)' }}>
      <Stack spacing={2}>
        <Typography variant="h6" className="font-semibold">
          Matrimonial Profile
        </Typography>

        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField label="Full name" fullWidth {...register('fullName')} error={!!errors.fullName} helperText={errors.fullName?.message} />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField label="Age" type="number" fullWidth {...register('age')} error={!!errors.age} helperText={errors.age?.message} />
          </Grid>
          <Grid item xs={12} md={3}>
            <TextField label="Gender" select fullWidth {...register('gender')} error={!!errors.gender} helperText={errors.gender?.message}>
              <MenuItem value="Male">Male</MenuItem>
              <MenuItem value="Female">Female</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </TextField>
          </Grid>

          <Grid item xs={12} md={4}>
            <TextField label="Religion" fullWidth {...register('religion')} error={!!errors.religion} helperText={errors.religion?.message} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="City / Location" fullWidth {...register('location')} error={!!errors.location} helperText={errors.location?.message} />
          </Grid>
          <Grid item xs={12} md={4}>
            <TextField label="Marital Status" fullWidth {...register('maritalStatus')} error={!!errors.maritalStatus} helperText={errors.maritalStatus?.message} />
          </Grid>

          <Grid item xs={12} md={6}>
            <TextField label="Education" fullWidth {...register('education')} error={!!errors.education} helperText={errors.education?.message} />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField label="Occupation" fullWidth {...register('occupation')} error={!!errors.occupation} helperText={errors.occupation?.message} />
          </Grid>

          <Grid item xs={12}>
            <TextField
              label="Family details"
              fullWidth
              multiline
              minRows={3}
              {...register('familyDetails')}
              error={!!errors.familyDetails}
              helperText={errors.familyDetails?.message}
            />
          </Grid>
        </Grid>

        <Paper className="p-4" sx={{ background: 'rgba(2,6,23,0.35)' }}>
          <Typography className="font-semibold">Partner preferences</Typography>
          <Grid container spacing={2} className="mt-1">
            <Grid item xs={6} md={2}>
              <TextField label="Min age" type="number" fullWidth {...register('preferences.minAge')} />
            </Grid>
            <Grid item xs={6} md={2}>
              <TextField label="Max age" type="number" fullWidth {...register('preferences.maxAge')} />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField label="Preferred location" fullWidth {...register('preferences.location')} />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField label="Preferred religion" fullWidth {...register('preferences.religion')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Preferred education" fullWidth {...register('preferences.education')} />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField label="Preferred occupation" fullWidth {...register('preferences.occupation')} />
            </Grid>
          </Grid>
        </Paper>

        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} alignItems="center">
          <Button variant="outlined" color="inherit" component="label">
            Upload photo
            <input hidden type="file" accept="image/*" onChange={(e) => setPhotoFile(e.target.files?.[0] || null)} />
          </Button>
          <div className="text-sm text-slate-300">
            {photoFile ? `Selected: ${photoFile.name}` : 'Max 2MB. JPG/PNG recommended.'}
          </div>
          <div className="flex-1" />
          <Button onClick={onSaveDraft} disabled={isSubmitting} variant="outlined" color="inherit">
            Save draft
          </Button>
          <Button onClick={onSubmitApproval} disabled={isSubmitting} variant="contained">
            Submit for approval
          </Button>
        </Stack>
      </Stack>
    </Paper>
  );
}

