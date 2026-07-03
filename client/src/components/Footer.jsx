import { Box, Link as MLink, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <Box className="border-t border-white/10 bg-slate-950/60">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Typography className="text-white font-semibold mb-3">Company</Typography>
            <div className="flex flex-col gap-2 text-slate-300">
              <MLink component={Link} to="/about" underline="none" color="inherit" className="hover:text-white">About Us</MLink>
              <MLink component={Link} to="/how-it-works" underline="none" color="inherit" className="hover:text-white">How It Works</MLink>
              <MLink component={Link} to="/contact" underline="none" color="inherit" className="hover:text-white">Contact</MLink>
            </div>
          </div>
          <div>
            <Typography className="text-white font-semibold mb-3">Legal</Typography>
            <div className="flex flex-col gap-2 text-slate-300">
              <MLink component={Link} to="/privacy" underline="none" color="inherit" className="hover:text-white">Privacy Policy</MLink>
              <MLink component={Link} to="/terms" underline="none" color="inherit" className="hover:text-white">Terms & Conditions</MLink>
            </div>
          </div>
          <div>
            <Typography className="text-white font-semibold mb-3">Quick Links</Typography>
            <div className="flex flex-col gap-2 text-slate-300">
              <MLink component={Link} to="/matches" underline="none" color="inherit" className="hover:text-white">Search Profiles</MLink>
              <MLink component={Link} to="/login" underline="none" color="inherit" className="hover:text-white">Login</MLink>
              <MLink component={Link} to="/register" underline="none" color="inherit" className="hover:text-white">Register</MLink>
            </div>
          </div>
          <div>
            <Typography className="text-white font-semibold mb-3">Social Links</Typography>
            <div className="flex flex-col gap-2 text-slate-300">
              <MLink href="https://facebook.com" target="_blank" rel="noreferrer" underline="none" color="inherit" className="hover:text-white">Facebook</MLink>
              <MLink href="https://instagram.com" target="_blank" rel="noreferrer" underline="none" color="inherit" className="hover:text-white">Instagram</MLink>
              <MLink href="https://linkedin.com" target="_blank" rel="noreferrer" underline="none" color="inherit" className="hover:text-white">LinkedIn</MLink>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-5 border-t border-white/10 text-center">
          <Typography variant="body2" className="text-slate-400">
            © 2026 Marriage Bureau. All rights reserved.
          </Typography>
        </div>
      </div>
    </Box>
  );
}

