import api from './api'

export const createComment = (postId: string, content: string) => {
  return api.post(`/posts/${postId}/comments`, { content })
}

export const getComments = (postId: string, page = 1, limit = 10) => {
  return api.get(`/posts/${postId}/comments`, {
    params: {
      page,
      limit
    }
  })
}

export const deleteComment = (commentId: string) => {
  return api.delete(`/posts/comments/${commentId}`)
}
