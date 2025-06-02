import { Box, Container, Stack, Typography } from '@mui/material'
import { imgList } from '../../../constants/imgList'
import Step from './step'

export default function Works() {
  return (
    <Box>
      <Container>
        <Stack gap={3}>
          <Typography variant='h2' textAlign='center'>
            How It Works
          </Typography>
          <Stack justifyContent='center' direction='row'>
            <Typography variant='h3' textAlign='center' maxWidth='80%'>
              Sadaora is a powerful platform that turns your data into the ultimate unlimited resource - just for you.
            </Typography>
          </Stack>
          <Stack component='ul' gap={2}>
            {imgList.map((item, index) => (
              <Stack component='li' key={`index-${index}`}>
                <Step title={item.title} description={item.description} img={item.src} index={index} />
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
