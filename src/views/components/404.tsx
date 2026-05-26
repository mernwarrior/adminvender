// pages/404.tsx

import { Typography, Box } from '@mui/material'

const Custom404 = () => {
  return (
    <Box sx={{ textAlign: 'center', mt: 20 }}>
      <Typography variant='h2' gutterBottom>
        404 - Page Not Found
      </Typography>
      <Typography variant='body1'>The page you're looking for does not exist or is restricted.</Typography>
    </Box>
  )
}

export default Custom404
