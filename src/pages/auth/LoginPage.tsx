import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'

import {
  Alert,
  Box,
  Button,
  Checkbox,
  Divider,
  FormControl,
  FormControlLabel,
  FormLabel,
  Link,
  Card as MuiCard,
  styled,
  TextField,
  Typography
} from '@mui/material'
import { isAxiosError } from 'axios'
import { useFormik } from 'formik'
import * as Yup from 'yup'

import { FacebookIcon, GoogleIcon } from '../../components/CustomIcons'
import { useAuth } from '../../context/AuthContext'

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px'
  },
  boxShadow: 'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  ...theme.applyStyles('dark', {
    boxShadow: 'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px'
  })
}))

const validationSchema = Yup.object({
  email: Yup.string().email('Invalid email address').required('Required'),
  password: Yup.string().required('Required')
})

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const formik = useFormik({
    initialValues: {
      email: '',
      password: ''
    },
    validationSchema,
    onSubmit: async values => {
      try {
        await login(values.email, values.password)
        navigate('/family')
      } catch (error) {
        if (isAxiosError(error)) {
          setError(error.response?.data?.error || 'Login failed')
        } else if (error instanceof Error) {
          setError(error.message)
        } else {
          setError('Login failed')
        }
      }
    }
  })

  return (
    <Card variant='outlined' sx={{ mt: { sm: 5, xs: 1 } }}>
      <Typography component='h1' variant='h4' sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}>
        Sign in
      </Typography>
      {error && (
        <Alert severity='error' sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}
      <Box
        component='form'
        onSubmit={formik.handleSubmit}
        noValidate
        sx={{
          display: 'flex',
          flexDirection: 'column',
          width: '100%',
          gap: 2
        }}
      >
        <FormControl>
          <FormLabel htmlFor='email'>Email</FormLabel>
          <TextField
            id='email'
            type='email'
            name='email'
            placeholder='your@email.com'
            autoComplete='email'
            required
            fullWidth
            variant='outlined'
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.email && Boolean(formik.errors.email)}
            helperText={formik.touched.email && formik.errors.email}
          />
        </FormControl>
        <FormControl>
          <FormLabel htmlFor='password'>Password</FormLabel>
          <TextField
            name='password'
            placeholder='••••••'
            type='password'
            id='password'
            autoComplete='current-password'
            required
            fullWidth
            variant='outlined'
            value={formik.values.password}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            error={formik.touched.password && Boolean(formik.errors.password)}
            helperText={formik.touched.password && formik.errors.password}
          />
        </FormControl>
        <FormControlLabel control={<Checkbox value='remember' color='primary' />} label='Remember me' />
        <Button type='submit' fullWidth variant='contained' disabled={formik.isSubmitting}>
          Sign in
        </Button>
      </Box>
      <Divider>or</Divider>
      <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
        <Button fullWidth variant='outlined' onClick={() => alert('Sign in with Google')} startIcon={<GoogleIcon />}>
          Sign in with Google
        </Button>
        <Button
          fullWidth
          variant='outlined'
          onClick={() => alert('Sign in with Facebook')}
          startIcon={<FacebookIcon />}
        >
          Sign in with Facebook
        </Button>
        <Typography sx={{ textAlign: 'center' }}>
          Don&apos;t have an account?{' '}
          <Link component={NavLink} to='/signup' variant='body2' sx={{ alignSelf: 'center' }}>
            Sign up
          </Link>
        </Typography>
      </Box>
    </Card>
  )
}
