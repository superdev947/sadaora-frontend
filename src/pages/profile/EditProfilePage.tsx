import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

import AddIcon from '@mui/icons-material/Add'
import DeleteIcon from '@mui/icons-material/Delete'
import EditIcon from '@mui/icons-material/Edit'
import {
  Avatar,
  Box,
  Button,
  Card,
  Chip,
  CircularProgress,
  Container,
  Divider,
  IconButton,
  TextField,
  Typography
} from '@mui/material'
import CoverImage from '../../assets/cover-image.jpg'

import { useFormik } from 'formik'
import * as Yup from 'yup'

import { uploadMedia } from '../../api/mediaService'
import { getProfile, updateProfile } from '../../api/profileService'
import { useAuth } from '../../context/AuthContext'

const validationSchema = Yup.object({
  name: Yup.string().required('Required'),
  headline: Yup.string(),
  bio: Yup.string(),
  interests: Yup.array().of(Yup.string())
})

export default function EditProfilePage() {
  const { user } = useAuth()
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [newInterest, setNewInterest] = useState('')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [backgroundFile, setBackgroundFile] = useState<File | null>(null)
  const [backgroundPreview, setBackgroundPreview] = useState('')

  const formik = useFormik({
    initialValues: {
      name: '',
      headline: '',
      bio: '',
      interests: [] as string[]
    },
    validationSchema,
    onSubmit: async values => {
      try {
        setLoading(true)

        let photoUrl = photoPreview
        if (photoFile) {
          const formData = new FormData()
          formData.append('media', photoFile)
          photoUrl = await uploadMedia(formData)
        }
        let backgroundUrl = backgroundPreview
        if (backgroundFile) {
          const formData = new FormData()
          formData.append('media', backgroundFile)
          backgroundUrl = await uploadMedia(formData)
        }
        await updateProfile({
          name: values.name,
          headline: values.headline,
          bio: values.bio,
          interests: JSON.stringify(values.interests),
          photoUrl,
          backgroundUrl
        })
        navigate('/profile')
      } catch (error) {
        setError('Failed to update profile')
        console.error('Profile update error:', error)
      } finally {
        setLoading(false)
      }
    }
  })

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true)
        const response = await getProfile(user?.id || '')
        const profile = response.data.data.profile

        formik.setValues({
          name: profile.name || '',
          headline: profile.headline || '',
          bio: profile.bio || '',
          interests: profile.interests || []
        })

        if (profile.photoUrl) {
          setPhotoPreview(profile.photoUrl)
        }
        if (profile.backgroundUrl) {
          setBackgroundPreview(profile.backgroundUrl)
        }
      } catch (error) {
        setError('Failed to fetch profile')
        console.error('Profile fetch error:', error)
      } finally {
        setLoading(false)
      }
    }

    if (user) {
      fetchProfile()
    }
  }, [user])

  const handleAddInterest = () => {
    if (newInterest.trim() && !formik.values.interests.includes(newInterest.trim())) {
      formik.setFieldValue('interests', [...formik.values.interests, newInterest.trim()])
      setNewInterest('')
    }
  }

  const handleRemoveInterest = (interestToRemove: string) => {
    formik.setFieldValue(
      'interests',
      formik.values.interests.filter(interest => interest !== interestToRemove)
    )
  }

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setPhotoFile(file)

      const reader = new FileReader()
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleBackgroundChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setBackgroundFile(file)

      const reader = new FileReader()
      reader.onloadend = () => {
        setBackgroundPreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  if (loading && !formik.values.name) {
    return (
      <Box display='flex' justifyContent='center' alignItems='center' minHeight='200px'>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <Container>
      <Typography variant='h4' component='h1' gutterBottom>
        Edit Profile
      </Typography>

      <Card>
        {error && (
          <Typography color='error' gutterBottom>
            {error}
          </Typography>
        )}

        <Box component='form' onSubmit={formik.handleSubmit}>
          <Box position='relative' overflow='hidden' sx={{ borderRadius: 1 }}>
            <Box
              display='flex'
              flexDirection='column'
              alignItems='center'
              my={4}
              sx={{ position: 'relative', zIndex: 2 }}
            >
              <Avatar
                src={photoPreview}
                alt={formik.values.name}
                sx={{ width: 120, height: 120, mb: 2, border: '0.3rem solid white' }}
              />
              <Button variant='contained' component='label'>
                Upload Photo
                <input type='file' hidden accept='image/*' onChange={handlePhotoChange} />
              </Button>
            </Box>
            <Box
              component='img'
              src={backgroundPreview || photoPreview || CoverImage}
              about='profile cover'
              sx={{ position: 'absolute', zIndex: 1, top: 0, objectFit: 'cover', width: '100%', height: '100%' }}
            />
            <IconButton
              component='label'
              color='primary'
              sx={{ position: 'absolute', zIndex: 1, top: '0.5rem', right: '0.5rem' }}
            >
              <EditIcon />
              <input type='file' hidden accept='image/*' onChange={handleBackgroundChange} />
            </IconButton>
          </Box>

          <Box px={2}>
            <Box my={3}>
              <TextField
                fullWidth
                id='name'
                name='name'
                label='Name'
                value={formik.values.name}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.name && Boolean(formik.errors.name)}
                helperText={formik.touched.name && formik.errors.name}
              />
            </Box>

            <Box mb={3}>
              <TextField
                fullWidth
                id='headline'
                name='headline'
                label='Headline'
                value={formik.values.headline}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.headline && Boolean(formik.errors.headline)}
                helperText={formik.touched.headline && formik.errors.headline}
              />
            </Box>

            <Box mb={3}>
              <TextField
                fullWidth
                id='bio'
                name='bio'
                label='Bio'
                multiline
                rows={4}
                value={formik.values.bio}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.bio && Boolean(formik.errors.bio)}
                helperText={formik.touched.bio && formik.errors.bio}
              />
            </Box>

            <Box mb={3}>
              <Typography variant='h6' gutterBottom>
                Interests
              </Typography>
              <Box display='flex' alignItems='center' mb={2}>
                <TextField
                  id='newInterest'
                  label='Add Interest'
                  value={newInterest}
                  onChange={e => setNewInterest(e.target.value)}
                  onKeyUp={e => e.key === 'Enter' && handleAddInterest()}
                  sx={{ mr: 1 }}
                />
                <IconButton color='primary' onClick={handleAddInterest} sx={{ border: 'none' }}>
                  <AddIcon />
                </IconButton>
              </Box>
              <Box display='flex' flexWrap='wrap' gap={1}>
                {formik.values.interests.map((interest, index) => (
                  <Chip
                    key={index}
                    label={interest}
                    onDelete={() => handleRemoveInterest(interest)}
                    deleteIcon={<DeleteIcon />}
                  />
                ))}
              </Box>
            </Box>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Box mb={3} px={2} display='flex' justifyContent='flex-end'>
            <Button variant='contained' type='submit' disabled={loading}>
              {loading ? <CircularProgress size={24} /> : 'Save Profile'}
            </Button>
          </Box>
        </Box>
      </Card>
    </Container>
  )
}
