import { Profile } from '../types'
import api from './api'

export const getProfile = (userId: string) => {
  return api.get(`/profile/${userId}`)
}

export const updateProfile = (
  formData: Omit<Profile, 'interests' | 'id' | 'userId' | 'user'> & { interests: string }
) => {
  return api.patch('/profile', formData)
}
