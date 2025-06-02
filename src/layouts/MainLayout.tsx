import { Outlet } from 'react-router-dom'

import { Box, Toolbar } from '@mui/material'
import AppBar from '../components/layout/AppBar'

export default function MainLayout() {
  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar />
      <Box
        component='main'
        sx={{
          flexGrow: 1,
          mt: 5,
          p: { sm: 3, xs: 1.5 },
          width: '100%',
          minHeight: '100vh',
          position: 'relative',
          overflowX: 'hidden',
          backgroundColor: theme => theme.palette.background.default
        }}
      >
        <Box
          component='img'
          alt='stars'
          src='/assets/stars.png'
          sx={{ position: 'absolute', left: '50%', top: '10%' }}
        />
        <Toolbar />
        <Outlet />
      </Box>
    </Box>
  )
}
