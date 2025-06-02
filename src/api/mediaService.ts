import api from './api'

export const uploadMedia = async (formData: FormData) => {
  try {
    const res = await api.post('/media', formData, {
      headers: {
        'Content-Type': 'multipart/form-data'
      }
    })

    return res.data.data.url
  } catch (error) {
    console.log('error', error)
  }
}
