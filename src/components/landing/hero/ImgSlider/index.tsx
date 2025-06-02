import { Box, Stack, Typography } from '@mui/material'
import { useKeenSlider } from 'keen-slider/react'

import { imgList } from '../../../../constants/imgList'

export default function ImgSlider() {
  const [sliderRef] = useKeenSlider<HTMLDivElement>(
    {
      loop: true
    },
    [
      slider => {
        let timeout: ReturnType<typeof setTimeout>
        let mouseOver = false
        function clearNextTimeout() {
          clearTimeout(timeout)
        }
        function nextTimeout() {
          clearTimeout(timeout)
          if (mouseOver) return
          timeout = setTimeout(() => {
            slider.next()
          }, 2000)
        }
        slider.on('created', () => {
          slider.container.addEventListener('mouseover', () => {
            mouseOver = true
            clearNextTimeout()
          })
          slider.container.addEventListener('mouseout', () => {
            mouseOver = false
            nextTimeout()
          })
          nextTimeout()
        })
        slider.on('dragStarted', clearNextTimeout)
        slider.on('animationEnded', nextTimeout)
        slider.on('updated', nextTimeout)
      }
    ]
  )

  return (
    <Box component='ul' ref={sliderRef} className='keen-slider' borderRadius='15px'>
      {imgList.map((item, index) => (
        <Stack className='keen-slider__slide' key={`index-${index}`} component='li'>
          <Box
            component='img'
            src={item.src}
            alt={item.alt}
            sx={{
              cursor: 'grab'
            }}
          />
          <Typography variant='subtitle1' textAlign='center'>
            {item.title}
          </Typography>
        </Stack>
      ))}
    </Box>
  )
}
