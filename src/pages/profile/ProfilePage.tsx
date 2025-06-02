import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import EditIcon from '@mui/icons-material/Edit'
import {
  Avatar,
  Box,
  Button,
  Card,
  CardMedia,
  Chip,
  CircularProgress,
  Container,
  Divider,
  Grid2,
  Typography
} from '@mui/material'

import { getPostsByUser } from '../../api/postService'
import { getProfile } from '../../api/profileService'
import CoverImage from '../../assets/cover-image.jpg'
import FollowButton from '../../components/profile/FollowButton'
import LikeButton from '../../components/profile/LikeButton'
import { useAuth } from '../../context/AuthContext'
import { Post, Profile } from '../../types'

export default function ProfilePage() {
  const { userId } = useParams()
  const { user: currentUser } = useAuth()
  const [loading, setLoading] = useState(true)
  const [posts, setPosts] = useState<Post[]>([])
  const [error, setError] = useState('')
  const [profile, setProfile] = useState<Profile | null>(null)
  const [followerCount, setFollowerCount] = useState(0)
  const [followingCount, setFollowingCount] = useState(0)
  const [likeCount, setLikeCount] = useState(0)

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)
        const response = await getProfile(`${userId || currentUser?.id}`)
        setProfile(response.data.data.profile)
        setFollowerCount(response.data.data.followerCount)
        setFollowingCount(response.data.data.followingCount)
        setLikeCount(response.data.data.likeCount)
      } catch (error) {
        setError('Failed to fetch profile')
        console.error('Profile fetch error:', error)
      } finally {
        setLoading(false)
      }
    }

    const fetchPosts = async () => {
      try {
        setLoading(true)
        const response = await getPostsByUser(`${userId || currentUser?.id}`)
        setPosts(response.data.data.posts)
      } catch (error) {
        setError('Failed to fetch profile')
        console.error('Profile fetch error:', error)
      } finally {
        setLoading(false)
      }
    }

    if (currentUser || userId) {
      fetchProfile()
      fetchPosts()
    }
  }, [userId, currentUser])

  if (loading) {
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

  if (!profile) {
    return (
      <Container>
        <Typography>Profile not found</Typography>
      </Container>
    )
  }

  const isCurrentUser = profile.userId === currentUser?.id

  const handleLikeChange = (liked: boolean) => {
    setLikeCount(prev => (liked ? prev + 1 : prev - 1))
  }

  return (
    <Container>
      <Card>
        <Box position='relative' sx={{ overflow: 'hidden', borderRadius: 1 }}>
          <Box
            display='flex'
            justifyContent='space-between'
            alignItems='flex-end'
            flexDirection={{ xs: 'column', sm: 'row' }}
            py={4}
            position='relative'
            zIndex={2}
            px={2}
          >
            <Box display='flex' flexDirection='column' alignItems='flex-start' sx={{ mt: 5 }}>
              <Avatar
                src={profile.photoUrl}
                alt={profile.name}
                sx={{ width: 120, height: 120, mb: 2, border: '0.3rem solid white' }}
              />
              <Typography variant='h4' component='h1' gutterBottom>
                {profile.name}
              </Typography>
              {profile.headline && (
                <Typography variant='subtitle1' color='text.secondary'>
                  {profile.headline}
                </Typography>
              )}
            </Box>

            <Box display='flex' alignItems='flex-end' justifyContent='flex-end' gap={2} flexWrap='wrap'>
              <Box>
                <Typography variant='subtitle1' fontWeight='600'>
                  {followingCount}
                </Typography>
                Following
              </Box>
              <Box>
                <Typography variant='subtitle1' fontWeight='600'>
                  {followerCount}
                </Typography>
                Follower
              </Box>
              <Box display='flex' alignItems='center'>
                <LikeButton isLiked profileId={profile.id} userId={profile.userId} onLikeChange={handleLikeChange} />
                <Typography variant='body1' ml={1}>
                  {likeCount}
                </Typography>
              </Box>
              <Box display='flex' alignItems='center'>
                <FollowButton userId={profile.userId} />
                {isCurrentUser && (
                  <Button variant='outlined' startIcon={<EditIcon />} component={Link} to='/profile/edit'>
                    Edit Profile
                  </Button>
                )}
              </Box>
            </Box>
          </Box>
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
              height: '10rem',
              borderRadius: 1,
              border: 'white solid 2px'
            }}
          />
        </Box>

        <Divider sx={{ my: 3 }} />

        <Box px={2} mt={3}>
          <Box mb={3}>
            <Typography variant='h6' gutterBottom>
              About
            </Typography>
            <Typography paragraph>{profile.bio || 'No bio provided'}</Typography>
          </Box>

          <Box mb={3}>
            <Typography variant='h6' gutterBottom>
              Contact
            </Typography>
            <Typography paragraph>Email: {profile.user.email}</Typography>
          </Box>

          {profile.interests && profile.interests.length > 0 && (
            <Box mb={3}>
              <Typography variant='h6' gutterBottom>
                Interests
              </Typography>
              <Box display='flex' flexWrap='wrap' gap={1}>
                {profile.interests.map((interest, index) => (
                  <Chip key={index} label={interest} />
                ))}
              </Box>
            </Box>
          )}
          {posts.length ? (
            <>
              <Typography variant='h6'>Posts</Typography>
              <Grid2 container spacing={2}>
                {posts.map(post => (
                  <Grid2 size={{ xs: 12, sm: 6, md: 4 }}>
                    <Card sx={{ height: '100%' }}>
                      {post.imageUrl && (
                        <CardMedia
                          component='img'
                          height='300'
                          image={post.imageUrl}
                          alt={post.imageDescription || 'Post image'}
                          sx={{ objectFit: 'contain' }}
                        />
                      )}
                      <Typography variant='h6' gutterBottom>
                        {post.title}
                      </Typography>
                      <Typography>{post.description}</Typography>
                    </Card>
                  </Grid2>
                ))}
              </Grid2>
            </>
          ) : (
            ''
          )}
        </Box>
      </Card>
    </Container>
  )
}
