import { Box, Container, Grid2, Stack, Typography } from '@mui/material'
import { featureList } from '../../../constants/featureList'
import FeatureCard from './FeatureCard'

export default function Introduction() {
  return (
    <Box paddingTop='100px' paddingBottom='100px'>
      <Container>
        <Stack direction='row' justifyContent='center'>
          <Typography variant='h2' textAlign='center' maxWidth='80%'>
            We deliver great quality and performance while offering you the most recent AI Business products
          </Typography>
        </Stack>
        <Grid2
          container
          spacing={2}
          component='ul'
          style={{
            listStyle: 'none'
          }}
        >
          {featureList.map((item, index) => (
            <Grid2 size={{ md: 3, sm: 6, xs: 12 }} component='li' key={`index-${index}`}>
              <FeatureCard title={item.title} description={item.description} />
            </Grid2>
          ))}
        </Grid2>
      </Container>
    </Box>
  )
}
