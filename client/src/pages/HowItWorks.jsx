import { Box, Grid, Paper, Stack, Typography } from '@mui/material';
import HowToRegIcon from '@mui/icons-material/HowToReg';
import BadgeIcon from '@mui/icons-material/Badge';
import ManageSearchIcon from '@mui/icons-material/ManageSearch';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import ChatOutlinedIcon from '@mui/icons-material/ChatOutlined';
import { AppShell } from '../components/AppShell';
import { PageMeta } from '../components/PageMeta';
import { PageTransition } from '../components/PageTransition';
import {
  staticHeroPaperSx,
  staticHeroPaddingSx,
  staticHeroTitleSx,
  staticHeroSubtitleSx,
  staticInteractiveCardSx,
} from '../theme/staticPageSx';

const steps = [
  { title: 'Register', desc: 'Create your account in a minute.', Icon: HowToRegIcon },
  { title: 'Create Profile', desc: 'Fill profile details and submit for approval.', Icon: BadgeIcon },
  { title: 'Search Matches', desc: 'Browse profiles with advanced filters.', Icon: ManageSearchIcon },
  { title: 'Send Interest', desc: 'Send and respond to requests securely.', Icon: FavoriteBorderIcon },
  { title: 'Chat', desc: 'Start private conversation with accepted users.', Icon: ChatOutlinedIcon },
];

const stepIconWrapSx = {
  flexShrink: 0,
  width: { xs: 40, sm: 44 },
  height: { xs: 40, sm: 44 },
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  borderRadius: 2.5,
  background: 'rgba(124,58,237,0.2)',
  color: '#c084fc',
};

export function HowItWorksPage() {
  return (
    <AppShell>
      <PageMeta title="How It Works" description="Understand the step-by-step matchmaking flow on our platform." />
      <PageTransition>
        <Stack spacing={{ xs: 2.5, md: 3 }} sx={{ width: '100%' }}>
          <Paper elevation={0} sx={{ ...staticHeroPaperSx, ...staticHeroPaddingSx }}>
            <Typography component="h1" sx={staticHeroTitleSx}>
              How It Works
            </Typography>
            <Typography sx={staticHeroSubtitleSx}>
              Simple and guided process from signup to successful connection.
            </Typography>
          </Paper>

          <Grid container spacing={{ xs: 2, sm: 2.5 }}>
            {steps.map((step, idx) => {
              const Icon = step.Icon;
              return (
                <Grid key={step.title} item xs={12} sm={6} md={4}>
                  <Paper
                    elevation={0}
                    sx={{
                      ...staticInteractiveCardSx,
                      p: { xs: 2.5, sm: 3 },
                    }}
                  >
                    <Box
                      sx={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: { xs: 1.5, sm: 2 },
                        mb: 1.5,
                        flexWrap: { xs: 'wrap', sm: 'nowrap' },
                      }}
                    >
                      <Box sx={stepIconWrapSx}>
                        <Icon sx={{ fontSize: { xs: 22, sm: 24 } }} />
                      </Box>
                      <Typography
                        component="h2"
                        sx={{
                          fontWeight: 600,
                          fontSize: { xs: '1rem', sm: '1.0625rem' },
                          lineHeight: 1.35,
                          pt: { xs: 0.25, sm: 0.5 },
                          minWidth: 0,
                        }}
                      >
                        {idx + 1}. {step.title}
                      </Typography>
                    </Box>
                    <Typography
                      sx={{
                        color: 'rgba(203, 213, 225, 0.95)',
                        fontSize: { xs: '0.875rem', sm: '0.9375rem' },
                        lineHeight: 1.65,
                        pl: { xs: 0, sm: 0 },
                      }}
                    >
                      {step.desc}
                    </Typography>
                  </Paper>
                </Grid>
              );
            })}
          </Grid>
        </Stack>
      </PageTransition>
    </AppShell>
  );
}
