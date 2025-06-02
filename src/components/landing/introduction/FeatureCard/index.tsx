import { Paper, Stack, Typography } from '@mui/material'

export default function FeatureCard({ title, description }: { title: string; description: string }) {
  return (
    <Paper
      sx={{
        padding: '15px',
        border: '1px solid #2E2F45',
        transition: '0.3s',
        cursor: 'pointer',
        height: '100%',
        ':hover': {
          opacity: '0.5'
        }
      }}
    >
      <Stack spacing={2}>
        <Typography variant='h4' textAlign='center'>
          {title}
        </Typography>
        <Typography variant='subtitle1' textAlign='center'>
          {description}
        </Typography>
      </Stack>
    </Paper>
  )
}
