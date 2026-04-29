import { Box, Typography } from '@mui/material';

export function Footer() {
  return (
    <Box className="border-t border-white/10">
      <div className="max-w-5xl mx-auto px-4 py-8 flex flex-col md:flex-row gap-3 md:items-center md:justify-between">
        <Typography variant="body2" className="text-slate-300">
          © {new Date().getFullYear()} Online Marriage Bureau Management System
        </Typography>
        <Typography variant="body2" className="text-slate-400">
          University project-ready MERN stack
        </Typography>
      </div>
    </Box>
  );
}

