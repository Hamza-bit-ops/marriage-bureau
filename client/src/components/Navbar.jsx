import { AppBar, Avatar, Box, Button, Divider, Drawer, IconButton, List, ListItem, ListItemButton, Menu, MenuItem, Toolbar, Typography } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useMemo, useState } from 'react';

const linkCls = ({ isActive }) =>
  `text-sm font-medium px-3 py-2 rounded-full transition-all ${isActive ? 'text-white bg-white/10' : 'text-slate-200 hover:text-white hover:bg-white/5'}`;

export function Navbar() {
  const { user, isAuthed, isAdmin, logout } = useAuth();
  const nav = useNavigate();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const dropdownOpen = Boolean(anchorEl);

  const items = useMemo(() => {
    const base = [
      { to: '/', label: 'Home' },
      { to: '/about', label: 'About Us' },
      { to: '/how-it-works', label: 'How It Works' },
      { to: '/matches', label: 'Search Profiles' },
      { to: '/contact', label: 'Contact Us' },
    ];
    return base;
  }, []);

  return (
    <AppBar position="sticky" elevation={0} color="transparent" sx={{ top: 0 }}>
      <Toolbar className="backdrop-blur-xl border-b border-white/10 bg-slate-950/60">
        <Typography
          component={Link}
          to="/"
          className="no-underline text-white font-semibold tracking-tight flex items-center gap-2"
          sx={{ mr: 2 }}
        >
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-violet-600/30 border border-violet-300/20">
            💍
          </span>
          Marriage Bureau
        </Typography>

        <Box className="hidden lg:flex gap-1 items-center ml-3">
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} className={linkCls}>
              {i.label}
            </NavLink>
          ))}
        </Box>

        <Box sx={{ flex: 1 }} />

        {!isAuthed ? (
          <Box className="hidden sm:flex gap-2">
            <Button variant="text" color="inherit" onClick={() => nav('/login')} sx={{ borderRadius: 999 }}>
              Login
            </Button>
            <Button variant="contained" onClick={() => nav('/register')} sx={{ borderRadius: 999, px: 2.2 }}>
              Register
            </Button>
          </Box>
        ) : (
          <Box className="hidden sm:flex items-center gap-2">
            <Button variant="text" color="inherit" onClick={() => nav('/dashboard')} sx={{ borderRadius: 999 }}>
              Dashboard
            </Button>
            <Button
              variant="outlined"
              color="inherit"
              onClick={() => {
                logout();
                nav('/');
              }}
              sx={{ borderRadius: 999 }}
            >
              Logout
            </Button>
            <Button
              onClick={(e) => setAnchorEl(e.currentTarget)}
              endIcon={<ExpandMoreIcon />}
              sx={{ borderRadius: 999, color: '#fff', textTransform: 'none' }}
            >
              <Avatar sx={{ width: 28, height: 28, mr: 1, fontSize: 12 }}>{user?.name?.slice(0, 1)?.toUpperCase() || 'U'}</Avatar>
              {user?.name || 'Profile'}
            </Button>
            <Menu
              anchorEl={anchorEl}
              open={dropdownOpen}
              onClose={() => setAnchorEl(null)}
              PaperProps={{ sx: { minWidth: 180, backgroundColor: '#111827', color: '#e5e7eb' } }}
            >
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  nav('/dashboard');
                }}
              >
                My Dashboard
              </MenuItem>
              {isAdmin && (
                <MenuItem
                  onClick={() => {
                    setAnchorEl(null);
                    nav('/admin/dashboard');
                  }}
                >
                  Admin Panel
                </MenuItem>
              )}
              <Divider />
              <MenuItem
                onClick={() => {
                  setAnchorEl(null);
                  logout();
                  nav('/');
                }}
              >
                Logout
              </MenuItem>
            </Menu>
          </Box>
        )}

        <IconButton
          className="lg:hidden"
          color="inherit"
          onClick={() => setOpen(true)}
          aria-label="Open menu"
        >
          <MenuIcon />
        </IconButton>

        <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
          <Box sx={{ width: 300, p: 1 }}>
            <Typography className="px-3 py-2 font-semibold">Menu</Typography>
            <List>
              {items.map((i) => (
                <ListItem key={i.to} disablePadding>
                  <ListItemButton
                    selected={pathname === i.to}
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
                      Register
                    </ListItemButton>
                  </ListItem>
                </>
              ) : (
                <>
                  <ListItem disablePadding>
                    <ListItemButton
                      onClick={() => {
                        setOpen(false);
                        nav('/dashboard');
                      }}
                    >
                      Dashboard
                    </ListItemButton>
                  </ListItem>
                  {isAdmin && (
                    <ListItem disablePadding>
                      <ListItemButton
                        onClick={() => {
                          setOpen(false);
                          nav('/admin/dashboard');
                        }}
                      >
                        Admin Panel
                      </ListItemButton>
                    </ListItem>
                  )}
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
                </>
              )}
            </List>
          </Box>
        </Drawer>
      </Toolbar>
    </AppBar>
  );
}

