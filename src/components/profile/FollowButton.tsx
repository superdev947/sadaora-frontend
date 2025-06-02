import { useEffect, useState } from 'react'

import { Button, CircularProgress } from '@mui/material'
import { checkFollowStatus, followUser, unfollowUser } from '../../api/followService'
import { useAuth } from '../../context/AuthContext'

interface FollowButtonProps {
  userId: string
}

export default function FollowButton({ userId }: FollowButtonProps) {
  const { user: currentUser } = useAuth()
  const [isFollowing, setIsFollowing] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isProcessing, setIsProcessing] = useState(false)

  useEffect(() => {
    if (!currentUser || currentUser.id === userId) {
      setIsLoading(false)

      return
    }

    const checkStatus = async () => {
      try {
        const response = await checkFollowStatus(userId)
        setIsFollowing(response.data.data.isFollowing)
      } catch (error) {
        console.error('Error checking follow status:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkStatus()
  }, [userId, currentUser])

  const handleFollow = async () => {
    if (!currentUser || isProcessing) return

    setIsProcessing(true)
    try {
      if (isFollowing) {
        await unfollowUser(userId)
        setIsFollowing(false)
      } else {
        await followUser(userId)
        setIsFollowing(true)
      }
    } catch (error) {
      console.error('Error toggling follow:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  if (isLoading || !currentUser || currentUser.id === userId) {
    return null
  }

  return (
    <Button
      variant={isFollowing ? 'outlined' : 'contained'}
      color='primary'
      onClick={handleFollow}
      disabled={isProcessing}
      sx={{ ml: 2 }}
    >
      {isProcessing ? <CircularProgress size={24} /> : isFollowing ? 'Unfollow' : 'Follow'}
    </Button>
  )
}
