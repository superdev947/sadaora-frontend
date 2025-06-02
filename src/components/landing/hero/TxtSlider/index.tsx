import { Box, Stack, Typography } from '@mui/material'
import { useKeenSlider } from 'keen-slider/react'

const textList = ['Your Data', 'Our Knowledge', 'Your Power']

export default function TxtSlider() {
  const [ref] = useKeenSlider<HTMLDivElement>({
    loop: true,
    slides: {
      origin: 'center',
      perView: 2,
      spacing: 10
    },
    vertical: true
  })

  return (
    <Stack alignItems='center'>
      <Box
        component='div'
        ref={ref}
        className='keen-slider'
        sx={{
          height: 150,
          boxShadow: 'inset 0px 0px 30px 3px #EDF1F1',
          borderRadius: '20px',
          width: '70% !important',
          cursor: 'grab'
        }}
      >
        {textList.map((item, index) => (
          <Box component='div' className='keen-slider__slide' key={`index-${index}`}>
            <Typography variant='h1' textAlign='center'>
              {item}
            </Typography>
          </Box>
        ))}
      </Box>
    </Stack>
  )
}

// import { Typography } from '@mui/material'
// import { useEffect } from 'react'

// export default function TxtSlider() {
//   useEffect(() => {
//     func()
//   }, [])

//   const func = () => {
//     document.addEventListener('DOMContentLoaded', function () {
//       // array with texts to type in typewriter
//       const dataText = ['Utrecht.', 'Full Service.', 'Webdevelopment.', 'Wij zijn Codefield!']

//       // type one text in the typwriter
//       // keeps calling itself until the text is finished
//       function typeWriter(text: string, i: number, fnCallback: () => void) {
//         // chekc if text isn't finished yet
//         if (i < text.length) {
//           // add next character to h1{
//           const h1Element = document.querySelector('h1')
//           if (h1Element) {
//             h1Element.innerHTML = text.substring(0, i + 1) + '<span aria-hidden="true"></span>'
//           }

//           // wait for a while and call this function again for next character
//           setTimeout(function () {
//             typeWriter(text, i + 1, fnCallback)
//           }, 100)
//         }

//         // text finished, call callback if there is a callback function
//         else if (typeof fnCallback == 'function') {
//           // call callback after timeout
//           setTimeout(fnCallback, 700)
//         }
//       }

//       // start a typewriter animation for a text in the dataText array
//       function StartTextAnimation(i: number) {
//         if (typeof dataText[i] == 'undefined') {
//           setTimeout(function () {
//             StartTextAnimation(0)
//           }, 20000)
//         }

//         // check if dataText[i] exists
//         if (i < dataText[i].length) {
//           // text exists! start typewriter animation
//           typeWriter(dataText[i], 0, function () {
//             // after callback (and whole text has been animated), start next text
//             StartTextAnimation(i + 1)
//           })
//         }
//       }

//       // start the text animation
//       StartTextAnimation(0)
//     })
//   }

//   return <Typography variant='h1'>Hello</Typography>
// }
