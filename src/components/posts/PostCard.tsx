import { useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'

import CommentIcon from '@mui/icons-material/Comment'
import DeleteIcon from '@mui/icons-material/Delete'
import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  CircularProgress,
  Divider,
  IconButton,
  TextField,
  Typography
} from '@mui/material'

import { isAxiosError } from 'axios'

import { createComment } from '../../api/commentService'
import { likePost, unlikePost } from '../../api/postLikeService'
import { deletePost } from '../../api/postService'
import { useAuth } from '../../context/AuthContext'
import { Comment, Post } from '../../types'

interface PostCardProps {
  post: Post
  onLikeChange?: (postId: string, isLiked: boolean, likeCount: number) => void
  onCommentAdded?: (postId: string, comment: Comment) => void
  onDelete?: (postId: string) => void
}

export default function PostCard({ post, onLikeChange, onCommentAdded, onDelete }: PostCardProps) {
  const { user: currentUser } = useAuth()
  const [isLiked, setIsLiked] = useState(post.isLiked || false)
  const [likeCount, setLikeCount] = useState(post.likeCount || 0)
  const [commentContent, setCommentContent] = useState('')
  const [isProcessing, setIsProcessing] = useState(false)
  const [showComments, setShowComments] = useState(false)
  const [comments, setComments] = useState(post.comments || [])

  const handleLike = async () => {
    if (!currentUser || isProcessing) return

    setIsProcessing(true)
    try {
      if (isLiked) {
        await unlikePost(post.id)
        setIsLiked(false)
        setLikeCount(prev => prev - 1)
        onLikeChange?.(post.id, false, likeCount - 1)
      } else {
        await likePost(post.id)
        setIsLiked(true)
        setLikeCount(prev => prev + 1)
        onLikeChange?.(post.id, true, likeCount + 1)
      }
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data?.error || 'Like failed')
      } else if (error instanceof Error) {
        toast.error(error.message)
      } else {
        toast.error('Like failed')
      }
    } finally {
      setIsProcessing(false)
    }
  }

  const handleAddComment = async () => {
    if (!commentContent.trim() || !currentUser || isProcessing) return

    setIsProcessing(true)
    try {
      const response = await createComment(post.id, commentContent)
      const newComment = response.data.data.comment
      setComments(prev => [newComment, ...prev])
      setCommentContent('')
      onCommentAdded?.(post.id, newComment)
    } catch (error) {
      console.error('Error adding comment:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  const handleDeletePost = async () => {
    if (!currentUser || currentUser.id !== post.user.id || isProcessing) return

    setIsProcessing(true)
    try {
      await deletePost(post.id)
      onDelete?.(post.id)
    } catch (error) {
      console.error('Error deleting post:', error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Card sx={{ mb: 3 }}>
      {post.imageUrl && (
        <CardMedia
          component='img'
          height='300'
          image={post.imageUrl}
          alt={post.imageDescription || 'Post image'}
          sx={{ objectFit: 'contain' }}
        />
      )}
      <CardContent>
        <Box display='flex' alignItems='center' mb={2}>
          <Avatar
            src={post.user.profile.photoUrl}
            alt={post.user.profile.name}
            component={Link}
            to={`/profile/${post.user.id}`}
          />
          <Box ml={2}>
            <Typography
              variant='subtitle1'
              component={Link}
              to={`/profile/${post.user.id}`}
              sx={{ textDecoration: 'none', color: 'inherit' }}
            >
              {post.user.profile.name}
            </Typography>
            <Typography variant='caption' color='text.secondary'>
              {new Date(post.createdAt).toLocaleString()}
            </Typography>
          </Box>
          {currentUser?.id === post.user.id && (
            <IconButton
              edge='end'
              onClick={handleDeletePost}
              disabled={isProcessing}
              sx={{ ml: 'auto', border: 'none' }}
            >
              {isProcessing ? <CircularProgress size={24} /> : <DeleteIcon />}
            </IconButton>
          )}
        </Box>

        <Typography variant='h6' gutterBottom>
          {post.title}
        </Typography>
        <Typography paragraph>{post.description}</Typography>

        <Divider sx={{ my: 2 }} />

        <Box display='flex' alignItems='center' mb={2}>
          <IconButton
            sx={{ border: 'none' }}
            aria-label='like'
            onClick={handleLike}
            disabled={isProcessing}
            color={isLiked ? 'error' : 'default'}
          >
            {isProcessing ? <CircularProgress size={24} /> : isLiked ? <FavoriteIcon /> : <FavoriteBorderIcon />}
          </IconButton>
          <Typography variant='body2' mr={2}>
            {likeCount}
          </Typography>

          <IconButton sx={{ border: 'none' }} aria-label='comment' onClick={() => setShowComments(!showComments)}>
            <CommentIcon />
          </IconButton>
          <Typography variant='body2'>{comments.length}</Typography>
        </Box>

        {showComments && (
          <Box>
            <Box display='flex' mb={2}>
              <Avatar
                src={currentUser?.profile?.photoUrl}
                alt={currentUser?.profile?.name}
                sx={{ width: 32, height: 32, mr: 1 }}
              />
              <TextField
                fullWidth
                variant='outlined'
                placeholder='Write a comment...'
                size='small'
                value={commentContent}
                onChange={e => setCommentContent(e.target.value)}
                onKeyUp={e => e.key === 'Enter' && handleAddComment()}
                InputProps={{
                  endAdornment: (
                    <Button size='small' onClick={handleAddComment} disabled={!commentContent.trim() || isProcessing}>
                      {isProcessing ? <CircularProgress size={24} /> : 'Post'}
                    </Button>
                  )
                }}
              />
            </Box>

            {comments.map(comment => (
              <Box key={comment.id} display='flex' mb={2}>
                <Avatar
                  src={comment.user.profile.photoUrl}
                  alt={comment.user.profile.name}
                  sx={{ width: 32, height: 32, mr: 1 }}
                  component={Link}
                  to={`/profile/${comment.user.id}`}
                />
                <Box>
                  <Typography
                    variant='subtitle2'
                    component={Link}
                    to={`/profile/${comment.user.id}`}
                    sx={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    {comment.user.profile.name}
                  </Typography>
                  <Typography variant='body2'>{comment.content}</Typography>
                  <Typography variant='caption' color='text.secondary'>
                    {new Date(comment.createdAt).toLocaleString()}
                  </Typography>
                </Box>
              </Box>
            ))}
          </Box>
        )}
      </CardContent>
    </Card>
  )
}
