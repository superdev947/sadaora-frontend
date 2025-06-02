import { Grid2, Paper, Stack, Typography } from '@mui/material'

export default function CaseCard({
  icon,
  title,
  description
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <Paper
      sx={{
        padding: '47px',
        border: '1px solid #2E2F45',
        transition: '0.3s',
        cursor: 'pointer',
        ':hover': {
          opacity: '0.5'
        }
      }}
    >
      <Grid2 spacing={3} container>
        <Grid2 size={{ lg: 1, md: 2, sm: 12, xs: 12 }} display='flex' justifyContent='center' alignItems='center'>
          <Stack
            width='70px'
            padding='15px'
            borderRadius='8px'
            display='flex'
            alignItems='center'
            justifyContent='center'
            sx={theme => ({
              ...theme.applyStyles('dark', {
                backgroundColor: '#262651'
              })
            })}
          >
            {icon}
          </Stack>
        </Grid2>
        <Grid2 size={{ lg: 11, md: 10 }}>
          <Stack spacing={2}>
            <Typography variant='h4'>{title}</Typography>
            <Typography variant='subtitle1'>{description}</Typography>
          </Stack>
        </Grid2>
      </Grid2>
    </Paper>
  )
}
