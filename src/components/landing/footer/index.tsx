import { Container, Stack, Typography, alpha, styled } from '@mui/material'

import Logo from '../../logo'

const StyledFooter = styled(Stack)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: 'blur(24px)',
  border: '1px solid',
  borderColor: theme.palette.divider,
  backgroundColor: alpha(theme.palette.background.default, 0.4),
  boxShadow: theme.shadows[1],
  padding: '8px 12px'
}))

export default function Footer() {
  return (
    <Container>
      <StyledFooter direction='row' justifyContent='space-between'>
        <Typography variant='subtitle2'>© 2025 All rights reserved.</Typography>
        <Stack direction='row' alignItems='center' gap={1}>
          <Logo />
          <Typography variant='subtitle2'>info@newblazr.com</Typography>
        </Stack>
      </StyledFooter>
    </Container>
  )
}
