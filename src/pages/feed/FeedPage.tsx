import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import SearchIcon from '@mui/icons-material/Search'
import SortIcon from '@mui/icons-material/Sort'
import {
  Avatar,
  Box,
  Card,
  CardContent,
  Chip,
  CircularProgress,
  Container,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Select,
  SelectChangeEvent,
  TextField,
  Typography
} from '@mui/material'

import api from '../../api/api'
import CoverImage from '../../assets/cover-image.jpg'
import FollowButton from '../../components/profile/FollowButton'
import LikeButton from '../../components/profile/LikeButton'
import { useAuth } from '../../context/AuthContext'
import { Profile } from '../../types'

export default function FeedPage() {
  const { user, isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const [profiles, setProfiles] = useState<Profile[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')
  const [sortBy, setSortBy] = useState<'recent' | 'popular'>('recent')

  // Debounce effect
  useEffect(() => {
    const timerId = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm)
      setPage(1) // Reset to first page when search term changes
    }, 500) // 500ms delay

    return () => {
      clearTimeout(timerId)
    }
  }, [searchTerm])

  const fetchProfiles = useCallback(async () => {
    try {
      setLoading(true)
      const response = await api.get(`/feed${isAuthenticated ? '' : '/public'}`, {
        params: {
          page,
          limit: 6,
          interests: debouncedSearchTerm,
          sortBy
        }
      })
      setProfiles(
        response.data.data.profiles.map((item: Profile) => ({ ...item, likeCount: item.likedByUsers?.length || 0 }))
      )
      setTotalPages(response.data.pagination.totalPages || 1)
    } catch (error) {
      setError('Failed to fetch profiles')
      console.error('Profiles fetch error:', error)
    } finally {
      setLoading(false)
    }
  }, [page, debouncedSearchTerm, isAuthenticated, sortBy])

  useEffect(() => {
    fetchProfiles()
  }, [fetchProfiles])

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
  }

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value)
  }

  const handleSortChange = (event: SelectChangeEvent) => {
    setSortBy(event.target.value as 'recent' | 'popular')
    setPage(1) // Reset to first page when changing sort
  }

  if (loading && !profiles.length) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' minHeight='200px'>
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Container>
        <Typography color='error'>{error}</Typography>
      </Container>
    )
  }

  return (
    <Container>
      <Typography variant='h4' component='h1' gutterBottom>
        Sadaora Families
      </Typography>

      <Box mb={4} sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <TextField
          sx={{ width: 300 }}
          variant='outlined'
          placeholder='Search by interests...'
          value={searchTerm}
          onChange={handleSearchChange}
          InputProps={{
            startAdornment: (
              <InputAdornment position='start'>
                <SearchIcon />
              </InputAdornment>
            )
          }}
        />
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel id='sort-select-label'>Sort by</InputLabel>
          <Select
            labelId='sort-select-label'
            id='sort-select'
            value={sortBy}
            label='Sort by'
            onChange={handleSortChange}
            startAdornment={
              <InputAdornment position='start'>
                <SortIcon />
              </InputAdornment>
            }
          >
            <MenuItem value='recent'>Most Recent</MenuItem>
            <MenuItem value='popular'>Most Popular</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {profiles.length === 0 ? (
        <Typography>No profiles found</Typography>
      ) : (
        <>
          <Box display='grid' gridTemplateColumns='repeat(auto-fill, minmax(300px, 1fr))' gap={3}>
            {profiles.map(profile => (
              <Card
                key={profile.id}
                sx={{
                  p: 0,
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column'
                }}
              >
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box display='flex' flexDirection='column' alignItems='center' mb={2}>
                    <Box
                      sx={{
                        width: '100%',
                        position: 'relative',
                        display: 'flex',
                        justifyContent: 'center',
                        cursor: 'pointer'
                      }}
                      onClick={() => navigate(`/profile/${profile.userId}`)}
                    >
                      <Box
                        component='img'
                        src={profile.backgroundUrl || profile.photoUrl || CoverImage}
                        about='profile cover'
                        sx={{
                          position: 'absolute',
                          zIndex: 1,
                          top: 0,
                          objectFit: 'cover',
                          width: '100%',
                          height: '10rem'
                        }}
                      />
                      <Avatar
                        src={profile.photoUrl}
                        alt={profile.name}
                        sx={{
                          width: 100,
                          height: 100,
                          mt: 10,
                          mb: 2,
                          border: '2px solid white',
                          position: 'relative',
                          zIndex: 2
                        }}
                      />
                    </Box>
                    <Typography variant='h6' sx={{ textDecoration: 'none', color: 'inherit' }}>
                      {profile.name}
                    </Typography>
                    {profile.headline && (
                      <Typography
                        variant='subtitle2'
                        color='text.secondary'
                        sx={{ textDecoration: 'none', color: 'inherit' }}
                      >
                        {profile.headline}
                      </Typography>
                    )}
                  </Box>
                  <Box sx={{ px: 2, pb: 2 }}>
                    {profile.interests && profile.interests.length > 0 && (
                      <Box mt={2}>
                        <Typography variant='body2' color='text.secondary' gutterBottom>
                          Interests:
                        </Typography>
                        <Box display='flex' flexWrap='wrap' gap={0.5}>
                          {profile.interests.map((interest, index) => (
                            <Chip key={index} label={interest} size='small' />
                          ))}
                        </Box>
                      </Box>
                    )}
                    <Box display='flex' justifyContent='space-between' alignItems='center' mt={2}>
                      <Box display='flex' alignItems='center'>
                        <LikeButton
                          isLiked={!!profile.likedByUsers?.find(e => e.email === user?.email)}
                          profileId={profile.id}
                          userId={profile.userId}
                          onLikeChange={isLiked => {
                            setProfiles(prev =>
                              prev.map(p =>
                                p.id === profile.id
                                  ? {
                                      ...p,
                                      isLiked,
                                      likeCount: isLiked ? (p.likeCount || 0) + 1 : (p.likeCount || 0) - 1
                                    }
                                  : p
                              )
                            )
                          }}
                        />
                        <Typography variant='body2' ml={1}>
                          {profile.likeCount || 0}
                        </Typography>
                      </Box>
                      <FollowButton userId={profile.userId} />
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            ))}
          </Box>

          {totalPages > 1 && (
            <Box display='flex' justifyContent='center' mt={4}>
              <Pagination count={totalPages} page={page} onChange={handlePageChange} color='primary' />
            </Box>
          )}
        </>
      )}
    </Container>
  )
}
