import { Box } from '@mui/material'
import { Link } from 'react-router-dom'

export default function Logo() {
  return (
    <Link to='/'>
      <Box component='img' src='/logo.png' alt='logo' />
    </Link>
  )
}
