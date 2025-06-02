import api from './api'

export const followUser = (userId: string) => {
  return api.post(`/follow/${userId}/follow`)
}

export const unfollowUser = (userId: string) => {
  return api.delete(`/follow/${userId}/unfollow`)
}

export const getFollowers = (userId: string) => {
  return api.get(`/follow/${userId}/followers`)
}

export const getFollowing = (userId: string) => {
  return api.get(`/follow/${userId}/following`)
}

export const checkFollowStatus = (userId: string) => {
  return api.get(`/follow/${userId}/check-follow`)
}
