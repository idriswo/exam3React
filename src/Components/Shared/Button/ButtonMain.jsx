import { Button } from '@mui/material'
import { memo } from 'react'

const ButtonMain = memo((props) => {
  const {name}= props
  return (
    <>
      <Button sx={{
        color: 'black',
        bgcolor: '#CAFF33',
        px: '20px',
        py: '10px',
        borderRadius: '82px'
      }}>{name}</Button>
    </>
  )
})

export default ButtonMain