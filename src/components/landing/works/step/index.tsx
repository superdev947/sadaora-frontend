import { Box, Grid2, IconButton, Stack, Typography } from '@mui/material'

export default function Step({
  img,
  title,
  description,
  index
}: {
  img: string
  title: string
  description: string
  index: number
}) {
  return (
    <Stack gap={2}>
      <Stack direction='row' justifyContent='center'>
        <IconButton sx={{ borderRadius: '50%' }}>{index + 1}</IconButton>
      </Stack>
      <Box
        borderRadius='15%'
        padding='50px'
        sx={theme => ({
          borderWidth: '5px 0px',
          borderStyle: 'solid',
          borderColor: '#e5e7ed',
          ...theme.applyStyles('dark', {
            borderColor: '#262651'
          })
        })}
      >
        <Grid2 container flexDirection={index % 2 === 1 ? 'row-reverse' : 'row'} spacing={2}>
          <Grid2 size={{ md: 6, sm: 12 }}>
            <Typography variant='h4'>{title}</Typography>
            <Typography variant='subtitle1'>{description}</Typography>
          </Grid2>
          <Grid2 size={{ md: 6, sm: 12 }}>
            <Box
              component='img'
              src={img}
              width='100%'
              borderRadius='15px'
              sx={{
                cursor: 'grab'
              }}
            />
          </Grid2>
        </Grid2>
      </Box>
    </Stack>
  )
}
