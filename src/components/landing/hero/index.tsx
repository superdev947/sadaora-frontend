import { Grid2, Box as MuiBox, Container as MuiContainer, styled, Typography } from '@mui/material'
import ImgSlider from './ImgSlider'
import TxtSlider from './TxtSlider'

const HeroContainer = styled(MuiContainer)(() => ({
  paddingBottom: '90px'
}))

const HeroBox = styled(MuiBox)(() => ({}))

export default function Hero() {
  return (
    <HeroBox>
      <HeroContainer>
        <Grid2 container paddingTop='50px' spacing={2}>
          <Grid2 size={{ md: 7, sm: 12 }} container spacing={2}>
            <Grid2 size={12} justifyContent='center' display='flex' alignItems='center'>
              <TxtSlider />
            </Grid2>
            <Grid2 size={12} justifyContent='center' display='flex' alignItems='center'>
              <Typography variant='subtitle1' textAlign='center' component='p'>
                Sadaora is a personalized intelligence platform that turns your data into insights and guidance. It will
                empower you to make the most informed and wisest decisions, fast. Sadaora combines your personal,
                professional, and external information to help deliver the best outcomes possible.
                <br />
                <br />
                Sign up now to join the waitlist! You'll receive pre-launch access to Sadaora; a chance to be a part of
                product development; beta testing opportunities and many other benefits!
              </Typography>
            </Grid2>
          </Grid2>
          <Grid2 size={{ md: 5, sm: 12 }}>
            <ImgSlider />
          </Grid2>
        </Grid2>
      </HeroContainer>
    </HeroBox>
  )
}
