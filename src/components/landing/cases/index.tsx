import { Box, Container, Stack, Typography } from '@mui/material'
import { caseList } from '../../../constants/caseList'
import CaseCard from './CaseCard'

export default function Cases() {
  return (
    <Box paddingTop='100px' paddingBottom='100px'>
      <Container>
        <Stack spacing={2}>
          <Typography variant='h2' textAlign='center'>
            Use Cases
          </Typography>
          <Typography variant='h3' textAlign='center'>
            Just a Few Ways to Use Sadaora
          </Typography>
        </Stack>
        <Stack component='ul' spacing={2}>
          {caseList.map((item, index) => (
            <Stack component='li' key={`index-${index}`}>
              <CaseCard description={item.description} icon={item.icon} title={item.title} />
            </Stack>
          ))}
        </Stack>
      </Container>
    </Box>
  )
}
