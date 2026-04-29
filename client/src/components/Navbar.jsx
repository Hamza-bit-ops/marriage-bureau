import { AppBar, Box, Button, Drawer, IconButton, List, ListItem, ListItemButton, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMemo, useState } from 'react';

const linkCls = ({ isActive }) =>
  `text-sm font-medium ${isActive ? 'text-white' : 'text-slate-200 hover:text-white'} transition`;

export function Navbar() {
  const { isAuthed, isAdmin, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const items = useMemo(() => {
    const base = [{ to: '/matches', label: 'Matches' }];
    if (isAuthed) base.push({ to: '/chat', label: 'Chat' }, { to: '/dashboard', label: 'Dashboard' });
    if (isAdmin) base.push({ to: '/admin', label: 'Admin' });
    return base;
  }, [isAuthed, isAdmin]);

  return (
    <AppBar position="sticky" elevation={0} color="transparent">
      <Toolbar className="backdrop-blur-md border-b border-white/10">
        <Typography
          component={Link}
          to="/"
          className="no-underline text-white font-semibold tracking-tight"
          sx={{ mr: 3 }}
        >
          OMBMS
        </Typography>

        <Box className="hidden md:flex gap-4 items-center">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} className={linkCls}>
              {i.label}
            </NavLink>
          ))}
        </Box>

        <Box sx={{ flex: 1 }} />

        {!isAuthed ? (
          <Box className="hidden sm:flex gap-2">
            <Button variant="text" color="inherit" onClick={() => nav('/login')}>
              Login
            </Button>
            <Button variant="contained" onClick={() => nav('/register')}>
              Create account
            </Button>
          </Box>
        ) : (
          <Box className="hidden sm:block">
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => {
                logout();
                nav('/');
              }}
            >
              Logout
            </Button>
          </Box>
        )}

        <IconButton
          className="md:hidden"
          color="inherit"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <MenuIcon />
        </IconButton>

        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <Box sx={{ width: 280, p: 1 }}>
            <Typography className="px-3 py-2 font-semibold">Menu</Typography>
            <List>
              {items.map((i) => (
                <ListItem key={i.to} disablePadding>
                  <ListItemButton
                    onClick={() => {
                      setOpen(false);
                      nav(i.to);
                    }}
                  >
                    {i.label}
                  </ListItemButton>
                </ListItem>
              ))}
              {!isAuthed ? (
                <>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => {
                        setOpen(false);
                        nav('/login');
                      }}
                    >
                      Login
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => {
                        setOpen(false);
                        nav('/register');
                      }}
                    >
                      Create account
                    </ListItemButton>
                  </ListItem>
                </>
              ) : (
                <ListItem disablePadding>
                  <ListItemButton
                    onClick={() => {
                      setOpen(false);
                      logout();
                      nav('/');
                    }}
                  >
                    Logout
                  </ListItemButton>
                </ListItem>
              )}
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
}

