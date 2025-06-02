import AddPhotoAlternateIcon from '@mui/icons-material/AddPhotoAlternate'
import CloseIcon from '@mui/icons-material/Close'
import {
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  TextField
} from '@mui/material'
import { useFormik } from 'formik'
import { useState } from 'react'
import * as Yup from 'yup'

import { uploadMedia } from '../../api/mediaService'
import { createPost } from '../../api/postService'
import { Post } from '../../types'

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  imageDescription: Yup.string()
})

interface CreatePostFormProps {
  onPostCreated?: (post: Post) => void
  open: boolean
  onClose: () => void
}

export default function CreatePostForm({ onPostCreated, open, onClose }: CreatePostFormProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const formik = useFormik({
    initialValues: {
      title: '',
      description: '',
      imageDescription: ''
    },
    validationSchema,
    onSubmit: async values => {
      try {
        setIsSubmitting(true)

        let imageUrl = ''
        if (imageFile) {
          const formData = new FormData()
          formData.append('media', imageFile)
          imageUrl = await uploadMedia(formData)
        }

        const response = await createPost({
          title: values.title,
          description: values.description,
          imageDescription: values.imageDescription,
          imageUrl
        })
        onPostCreated?.(response.data.data.post)

        // Reset form
        formik.resetForm()
        setImagePreview(null)
        setImageFile(null)
        onClose()
      } catch (error) {
        console.error('Error creating post:', error)
      } finally {
        setIsSubmitting(false)
      }
    }
  })

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0]
      setImageFile(file)

      const reader = new FileReader()
      reader.onloadend = () => {
        setImagePreview(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleRemoveImage = () => {
    setImagePreview(null)
    setImageFile(null)
  }

  const handleClose = () => {
    formik.resetForm()
    setImagePreview(null)
    setImageFile(null)
    onClose()
  }

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth='md'>
      <DialogTitle>Create a Post</DialogTitle>
      <DialogContent>
        <form onSubmit={formik.handleSubmit}>
          <TextField
            fullWidth
            id='title'
            name='title'
            label='Title'
            value={formik.values.title}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.title && Boolean(formik.errors.title)}
            helperText={formik.touched.title && formik.errors.title}
            sx={{ mb: 2, mt: 2 }}
          />

          <TextField
            fullWidth
            id='description'
            name='description'
            label='Description'
            multiline
            rows={4}
            value={formik.values.description}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.description && Boolean(formik.errors.description)}
            helperText={formik.touched.description && formik.errors.description}
            sx={{ mb: 2 }}
          />

          {imagePreview && (
            <Box position='relative' mb={2}>
              <img
                src={imagePreview}
                alt='Preview'
                style={{
                  width: '100%',
                  maxHeight: '300px',
                  objectFit: 'cover',
                  borderRadius: '4px'
                }}
              />
              <IconButton
                onClick={handleRemoveImage}
                sx={{
                  border: 'none',
                  position: 'absolute',
                  top: 8,
                  right: 8,
                  backgroundColor: 'rgba(0,0,0,0.5)',
                  color: 'white',
                  '&:hover': {
                    backgroundColor: 'rgba(0,0,0,0.7)'
                  }
                }}
              >
                <CloseIcon />
              </IconButton>
            </Box>
          )}

          <TextField
            fullWidth
            id='imageDescription'
            name='imageDescription'
            label='Image Description (optional)'
            value={formik.values.imageDescription}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.imageDescription && Boolean(formik.errors.imageDescription)}
            helperText={formik.touched.imageDescription && formik.errors.imageDescription}
            InputProps={{
              startAdornment: (
                <InputAdornment position='start'>
                  <IconButton component='label' sx={{ border: 'none' }}>
                    <AddPhotoAlternateIcon />
                    <input type='file' hidden accept='image/*' onChange={handleImageChange} />
                  </IconButton>
                </InputAdornment>
              )
            }}
            sx={{ mb: 2 }}
          />

          <DialogActions>
            <Button onClick={handleClose}>Cancel</Button>
            <Button type='submit' variant='contained' disabled={isSubmitting || !formik.isValid}>
              {isSubmitting ? <CircularProgress size={24} /> : 'Post'}
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  )
}
