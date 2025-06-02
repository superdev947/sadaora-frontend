import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import { AccountCircle, Logout } from '@mui/icons-material'
import CloseRoundedIcon from '@mui/icons-material/CloseRounded'
import MenuIcon from '@mui/icons-material/Menu'
import {
  alpha,
  AppBar,
  Avatar,
  Box,
  Button,
  Container,
  Divider,
  Drawer,
  IconButton,
  Link,
  MenuItem,
  styled,
  Toolbar
} from '@mui/material'
import { useAuth } from '../../context/AuthContext'
import ColorModeIcon from './ColorModeIcon'

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: 'blur(24px)',
  border: '1px solid',
  borderColor: theme.palette.divider,
  backgroundColor: alpha(theme.palette.background.default, 0.4),
  boxShadow: theme.shadows[1],
  padding: '8px 12px'
}))

export default function AppAppBar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen)
  }

  return (
    <AppBar
      position='fixed'
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        mt: 'calc(var(--template-frame-height, 0px) + 28px)'
      }}
    >
      <Container>
        <StyledToolbar variant='dense' disableGutters>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 0 }}>
            <Link href='/'>
              <Box component='img' src='/logo.png' alt='logo' sx={{ height: '40px', width: '40px' }} />
            </Link>
            <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
              <Button variant='text' color='info' size='small' onClick={() => navigate('/family')}>
                Families
              </Button>
              <Button variant='text' color='info' size='small' onClick={() => navigate('/posts')}>
                Posts
              </Button>
              {isAuthenticated ? (
                <>
                  <IconButton size='small' onClick={() => navigate('/profile')}>
                    {user?.profile?.photoUrl ? (
                      <Avatar alt={user.profile.name} src={user.profile.photoUrl} sx={{ width: 32, height: 32 }} />
                    ) : (
                      <AccountCircle />
                    )}
                  </IconButton>
                  <IconButton size='small' onClick={logout}>
                    <Logout />
                  </IconButton>
                </>
              ) : (
                <>
                  <Button color='primary' variant='text' size='small' onClick={() => navigate('/login')}>
                    Sign in
                  </Button>
                  <Button color='primary' variant='contained' size='small' onClick={() => navigate('/signup')}>
                    Sign up
                  </Button>
                </>
              )}
              <ColorModeIcon />
            </Box>
          </Box>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
            <ColorModeIcon />
            <IconButton size='small' aria-label='Menu button' onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor='top'
              open={open}
              onClose={toggleDrawer(false)}
              PaperProps={{
                sx: {
                  top: 'var(--template-frame-height, 0px)'
                }
              }}
            >
              <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'flex-end'
                  }}
                >
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>

                <MenuItem onClick={() => navigate('/family')}>Families</MenuItem>
                <MenuItem onClick={() => navigate('/posts')}>Posts</MenuItem>
                <Divider sx={{ my: 3 }} />
                {isAuthenticated ? (
                  <>
                    <MenuItem>
                      <Button
                        startIcon={
                          <>
                            {user?.profile?.photoUrl ? (
                              <Avatar
                                alt={user.profile.name}
                                src={user.profile.photoUrl}
                                sx={{ width: 32, height: 32 }}
                              />
                            ) : (
                              <AccountCircle />
                            )}
                          </>
                        }
                        color='primary'
                        variant='text'
                        fullWidth
                        onClick={() => navigate('/profile')}
                      >
                        Profile
                      </Button>
                    </MenuItem>

                    <MenuItem>
                      <Button color='primary' variant='contained' fullWidth onClick={logout}>
                        Logout
                      </Button>
                    </MenuItem>
                  </>
                ) : (
                  <>
                    <MenuItem>
                      <Button color='primary' variant='contained' fullWidth onClick={() => navigate('/login')}>
                        Sign up
                      </Button>
                    </MenuItem>
                    <MenuItem>
                      <Button color='primary' variant='outlined' fullWidth onClick={() => navigate('/signup')}>
                        Sign in
                      </Button>
                    </MenuItem>
                  </>
                )}
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  )
}
