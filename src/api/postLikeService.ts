import api from './api'

export const likePost = (postId: string) => {
  return api.post(`/posts/${postId}/like`)
}

export const unlikePost = (postId: string) => {
  return api.delete(`/posts/${postId}/unlike`)
}

export const checkPostLikeStatus = (postId: string) => {
  return api.get(`/posts/${postId}/check-like`)
}
