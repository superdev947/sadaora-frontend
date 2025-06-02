import { useCallback, useEffect, useState } from 'react'

import { Box, Button, CircularProgress, Container, Typography } from '@mui/material'
import { debounce } from 'lodash'

import { getPosts } from '../../api/postService'
import CreatePostForm from '../../components/posts/CreatePostForm'
import PostCard from '../../components/posts/PostCard'
import { useAuth } from '../../context/AuthContext'
import { Comment, Post } from '../../types'

export default function PostsPage() {
  const { isAuthenticated } = useAuth()
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(true)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [page, setPage] = useState(1)
  const [hasMore, setHasMore] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await getPosts(page, 3, isAuthenticated)

      setPosts(prev => {
        // If it's the first page, replace all posts
        if (page === 1) {
          return response.data.data.posts
        }

        // For subsequent pages, merge new posts
        const newPosts = response.data.data.posts
        const existingIds = new Set(prev.map(post => post.id))
        const uniqueNewPosts = newPosts.filter((post: Post) => !existingIds.has(post.id))

        
        return [...prev, ...uniqueNewPosts]
      })

      setHasMore(response.data.pagination.currentPage < response.data.pagination.totalPages)
    } catch (error) {
      setError('Failed to load posts. Please try again later.')
      console.error('Error fetching posts:', error)
    } finally {
      setLoading(false)
    }
  }, [page])

  // Initial data load
  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  // Infinite scroll handler
  useEffect(() => {
    const handleScroll = debounce(() => {
      const { scrollTop, clientHeight, scrollHeight } = document.documentElement
      const isNearBottom = scrollTop + clientHeight >= scrollHeight - 100

      if (isNearBottom && !loading && hasMore) {
        setPage(prev => prev + 1)
      }
    }, 200)

    window.addEventListener('scroll', handleScroll)

    return () => {
      handleScroll.cancel()
      window.removeEventListener('scroll', handleScroll)
    }
  }, [loading, hasMore])

  const handlePostCreated = (newPost: Post) => {
    setPosts(prev => [newPost, ...prev])
  }

  const handlePostDeleted = (postId: string) => {
    setPosts(prev => prev.filter(post => post.id !== postId))
  }

  const handleLikeChange = (postId: string, isLiked: boolean, likeCount: number) => {
    setPosts(prev => prev.map(post => (post.id === postId ? { ...post, isLiked, likeCount } : post)))
  }

  const handleCommentAdded = (postId: string, comment: Comment) => {
    setPosts(prev =>
      prev.map(post =>
        post.id === postId
          ? {
              ...post,
              comments: [comment, ...(post.comments || [])],
              commentCount: (post.commentCount || 0) + 1
            }
          : post
      )
    )
  }

  return (
    <Container>
      <Box display='flex' justifyContent='space-between' alignItems='center' mb={3}>
        <Typography variant='h4' component='h1'>
          Posts
        </Typography>
        {isAuthenticated && (
          <Button variant='contained' onClick={() => setIsModalOpen(true)}>
            Create New Post
          </Button>
        )}
      </Box>

      {error && (
        <Typography color='error' align='center' my={2}>
          {error}
        </Typography>
      )}

      {loading && page === 1 ? (
        <Box display='flex' justifyContent='center' alignItems='center' minHeight='200px'>
          <CircularProgress />
        </Box>
      ) : posts.length === 0 ? (
        <Box textAlign='center' my={4}>
          <Typography variant='h6' gutterBottom>
            No posts yet
          </Typography>
          <Typography variant='body1' color='textSecondary'>
            Be the first to share something!
          </Typography>
        </Box>
      ) : (
        <>
          {posts.map(post => (
            <Box key={post.id} mb={3}>
              <PostCard
                post={post}
                onLikeChange={handleLikeChange}
                onCommentAdded={handleCommentAdded}
                onDelete={handlePostDeleted}
              />
            </Box>
          ))}

          {loading && (
            <Box display='flex' justifyContent='center' my={4}>
              <CircularProgress size={24} />
            </Box>
          )}

          {!hasMore && posts.length > 0 && (
            <Typography variant='body2' color='textSecondary' align='center' my={2}>
              You've reached the end of posts
            </Typography>
          )}
        </>
      )}
      <CreatePostForm open={isModalOpen} onClose={() => setIsModalOpen(false)} onPostCreated={handlePostCreated} />
    </Container>
  )
}
