import api from './api'

export const likeProfile = (profileId: string) => {
  return api.post(`/like/${profileId}/like`)
}

export const unlikeProfile = (profileId: string) => {
  return api.delete(`/like/${profileId}/unlike`)
}

export const getProfileLikes = (profileId: string) => {
  return api.get(`/like/${profileId}/likes`)
}

export const checkLikeStatus = (profileId: string) => {
  return api.get(`/like/${profileId}/check-like`)
}
