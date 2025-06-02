import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Container as MuiContainer,
  Stack,
  Typography,
  styled
} from '@mui/material'
import { useState } from 'react'

import { faqList } from '../../../constants/faqList'

const Container = styled(MuiContainer)(() => ({
  paddingTop: '150px',
  paddingBottom: '150px'
}))

export default function Faq() {
  const [selectedIndex, setSelectedIndex] = useState(0)

  const handleChange = (panel: number) => {
    setSelectedIndex(panel)
  }

  return (
    <Box>
      <Container>
        <Stack spacing={2}>
          <Typography variant='h2' textAlign='center'>
            We Have Answered Almost All Your Questions
          </Typography>
          <Stack component='ul' gap={2}>
            {faqList.map((item, index) => (
              <Stack component='li' key={`index-${index}`}>
                <Accordion
                  expanded={index === selectedIndex}
                  onChange={() => handleChange(index)}
                  sx={theme => ({
                    ...theme.applyStyles('dark', {
                      backgroundColor: '#15152c88',
                      border: '1px solid #3c3c77'
                    })
                  })}
                >
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography variant='h4'>{item.question}</Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    <Typography variant='subtitle1'>{item.answer}f</Typography>
                  </AccordionDetails>
                </Accordion>
              </Stack>
            ))}
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
