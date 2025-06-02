import { useState } from 'react'

import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import { CircularProgress, IconButton } from '@mui/material'
import { likeProfile, unlikeProfile } from '../../api/likeService'
import { useAuth } from '../../context/AuthContext'

interface LikeButtonProps {
  isLiked: boolean
  profileId: string
  userId: string
  onLikeChange?: (isLiked: boolean) => void
}

export default function LikeButton({ isLiked: initialIsLiked, profileId, userId, onLikeChange }: LikeButtonProps) {
  const { user: currentUser } = useAuth()
  const [isLiked, setIsLiked] = useState(initialIsLiked)
  const [isProcessing, setIsProcessing] = useState(false)

  const handleLike = async () => {
    if (!currentUser || isProcessing) return

    setIsProcessing(true)
    try {
      if (isLiked) {
        await unlikeProfile(profileId)
        setIsLiked(false)
        onLikeChange?.(false)
      } else {
        await likeProfile(profileId)
        setIsLiked(true)
        onLikeChange?.(true)
      }
    } catch (error) {
      console.error('Error toggling like:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  if (!currentUser || currentUser?.id === userId) {
    return (
      <IconButton aria-label='like' color='default' size='small'>
        <FavoriteIcon />
      </IconButton>
    )
  }

  return (
    <IconButton
      aria-label='like'
      size='small'
      onClick={handleLike}
      disabled={isProcessing}
      color={isLiked ? 'error' : 'default'}
    >
      {isProcessing ? <CircularProgress size={24} /> : isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
    </IconButton>
  )
}
