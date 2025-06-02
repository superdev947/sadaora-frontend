import { Post } from '../types'
import api from './api'

export const createPost = (formData: Pick<Post, 'title' | 'description' | 'imageDescription' | 'imageUrl'>) => {
  return api.post('/posts', formData)
}

export const getPosts = (page = 1, limit = 10, isAuthenticated: boolean) => {
  return api.get(`/posts/${isAuthenticated ? '' : 'public'}`, {
    params: {
      page,
      limit
    }
  })
}

export const getPostsByUser = (userId: string) => {
  return api.get(`/posts/${userId}/user`)
}

export const getPostById = (postId: string) => {
  return api.get(`/posts/${postId}`)
}

export const deletePost = (postId: string) => {
  return api.delete(`/posts/${postId}`)
}
