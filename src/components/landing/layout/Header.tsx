import { Toolbar as MuiToolbar, styled } from '@mui/material'

import ColorModeIcon from '../../layout/ColorModeIcon'
import Logo from '../../logo'

const Toolbar = styled(MuiToolbar)(() => ({
  display: 'flex',
  justifyContent: 'space-between'
}))

export default function Header() {
  return (
    <>
      <Toolbar>
        <Logo />
        <ColorModeIcon />
      </Toolbar>
    </>
  )
}
