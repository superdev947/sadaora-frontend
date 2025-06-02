import { lazy, Suspense, useEffect } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'

import { Box, CircularProgress } from '@mui/material'
import { useAuth } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import Landing from './pages/landing'

import 'keen-slider/keen-slider.min.css'

// Lazy-loaded pages
const LoginPage = lazy(() => import('./pages/auth/LoginPage'))
const SignupPage = lazy(() => import('./pages/auth/SignupPage'))
const FeedPage = lazy(() => import('./pages/feed/FeedPage'))
const PostsPage = lazy(() => import('./pages/posts/PostsPage'))
const EditProfilePage = lazy(() => import('./pages/profile/EditProfilePage'))
const ProfilePage = lazy(() => import('./pages/profile/ProfilePage'))

function App() {
  const { isAuthenticated, isLoading, checkAuth } = useAuth()

  useEffect(() => {
    checkAuth()
  }, [checkAuth])

  if (isLoading) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' minHeight='100vh'>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Suspense
      fallback={
        <Box display='flex' justifyContent='center' alignItems='center' minHeight='100vh'>
          <CircularProgress />
        </Box>
      }
    >
      <Routes>
        {/* Protected routes */}
        <Route element={<MainLayout />}>
          <Route path='/login' element={<LoginPage />} />
          <Route path='/signup' element={<SignupPage />} />
          <Route path='/' element={<Landing />} />
          <Route path='/family' element={<FeedPage />} />
          <Route path='/profile' element={<ProfilePage />} />
          <Route path='/profile/:userId' element={<ProfilePage />} />
          <Route path='/profile/edit' element={<EditProfilePage />} />
          <Route path='/posts' element={<PostsPage />} />
        </Route>

        {/* Catch all */}
        <Route path='*' element={<Navigate to={isAuthenticated ? '/' : '/login'} />} />
      </Routes>
    </Suspense>
  )
}

export default App
