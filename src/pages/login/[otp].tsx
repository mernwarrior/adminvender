import { useEffect, useState, ReactNode } from 'react'
import { useRouter } from 'next/router'
import Typography from '@mui/material/Typography'
import Box from '@mui/material/Box'
import CircularProgress from '@mui/material/CircularProgress'
import BlankLayout from 'src/@core/layouts/BlankLayout'
import LoginPageContent from 'src/views/components/forms/LoginForm'

import Dialog from '@mui/material/Dialog'
import DialogTitle from '@mui/material/DialogTitle'
import DialogContent from '@mui/material/DialogContent'
import IconButton from '@mui/material/IconButton'
import CloseIcon from '@mui/icons-material/Close'

const VALID_CODES = ['373737', '363636']

const bounceAnimation = {
  '@keyframes bounce': {
    '0%, 100%': {
      transform: 'translateY(0)',
      animationTimingFunction: 'cubic-bezier(0.8, 0, 1, 1)'
    },
    '50%': {
      transform: 'translateY(-15px)',
      animationTimingFunction: 'cubic-bezier(0, 0, 0.2, 1)'
    }
  },
  animation: 'bounce 2s infinite'
}

const fadeInAnimation = {
  '@keyframes fadeIn': {
    from: { opacity: 0 },
    to: { opacity: 1 }
  },
  animation: 'fadeIn 1s ease-in'
}

const ErrorImage = () => (
  <Box
    component='img'
    src='/images/invalid.png' // Replace with your error image path
    alt='Error Illustration'
    sx={{
      width: '100%',
      maxWidth: 300,
      display: 'block',
      mx: 'auto',
      mb: 3,
      userSelect: 'none'
    }}
  />
)

const LoginPageWrapper = () => {
  const router = useRouter()
  const { otp } = router.query
  const [isValid, setIsValid] = useState<boolean | null>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (typeof otp === 'string') {
      const valid = VALID_CODES.includes(otp)
      setIsValid(valid)
      if (!valid) setOpen(true)
    } else {
      setIsValid(false)
      setOpen(true)
    }
  }, [otp])

  const handleClose = () => {
    setOpen(false)
    router.push('/')
  }

  if (isValid === null) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 20 }}>
        <CircularProgress />
      </Box>
    )
  }

  return (
    <>
      {isValid ? (
        <LoginPageContent />
      ) : (
        <Dialog open={open} onClose={handleClose} aria-labelledby='error-dialog-title' maxWidth='xs' fullWidth>
          <DialogTitle sx={{ m: 0, p: 2, fontWeight: 'bold' }}>
            Invalid or Missing Code <span style={{ display: 'inline-block', ...bounceAnimation }}>😖</span>
            <IconButton
              aria-label='close'
              onClick={handleClose}
              sx={{
                position: 'absolute',
                right: 8,
                top: 8,
                color: theme => theme.palette.grey[500]
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers sx={{ textAlign: 'center', ...fadeInAnimation }}>
            <ErrorImage />
            <Typography variant='body1'>Please access the login page through a valid link.</Typography>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}

LoginPageWrapper.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>
LoginPageWrapper.guestGuard = true

export default LoginPageWrapper
