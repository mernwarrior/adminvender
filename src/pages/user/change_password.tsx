import * as yup from 'yup'
import { useForm, Controller } from 'react-hook-form'
import { yupResolver } from '@hookform/resolvers/yup'
import { Box, Button, Paper, Typography, Container, IconButton, InputAdornment, CircularProgress } from '@mui/material'
import CustomTextField from 'src/@core/components/mui/text-field'
import toast from 'react-hot-toast'
import { useState } from 'react'
import { Visibility, VisibilityOff } from '@mui/icons-material'
import { useChangePassword } from 'src/service/authService'
import Pattern from 'src/views/components/forms/Pattern'
import { useLogout } from 'src/service/authService'
import { useAuth } from 'src/hooks/useAuth'
import { useRouter } from 'next/router'
// ✅ Schema validation
const schema = yup.object().shape({
  oldPassword: yup.string().required('Old password is required'),
  newPassword: yup
    .string()
    .required('New password is required')
    .notOneOf([yup.ref('oldPassword')], 'New password must be different from old password')
    .min(8, 'New password must be at least 8 characters'),
  confirmPassword: yup
    .string()
    .required('Confirm password is required')
    .oneOf([yup.ref('newPassword')], 'Passwords must match'),
  pattern: yup.string().optional() // used in validation if needed
})

const defaultValues = {
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
  pattern: ''
}

interface FormData {
  oldPassword: string
  newPassword: string
  confirmPassword: string
  pattern: string
}

const ChangePassword = () => {
  const {
    control,
    handleSubmit,
    formState: { errors }
  } = useForm<FormData>({
    defaultValues,
    mode: 'onBlur',
    resolver: yupResolver(schema)
  })
const router = useRouter()
const { logout } = useAuth()

const { mutate: logoutApi } = useLogout({
  onSuccess: () => {
    logout()
    router.push('/login')
  },
  onError: () => {
    logout() // fallback
    router.push('/login')
  }
})
  // State for visibility toggles
  const [showOldPassword, setShowOldPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  // State for pattern
  const [pattern, setPattern] = useState('')

  // Mutation hook
  const { mutate: changePassword, isPending } = useChangePassword({
   onSuccess: () => {
  toast.success('✅ Password changed successfully!')

  setTimeout(() => {
    logoutApi()
  }, 1000)
},
    onError: (error: any) => {
      const message = error?.response?.data?.message || '❌ Failed to change password.'
      toast.error(message)
    }
  })

  // ✅ Submit handler
  const onSubmit = (values: FormData) => {
    if (!pattern) {
      toast.error('Invalid pattern input')
      
return
    }

    changePassword({
      oldPassword: values.oldPassword,
      newPassword: values.newPassword,
      pattern: pattern // ✅ Sending pattern to backend
    })
  }

  return (
    <Container maxWidth='sm' sx={{ mt: 5 }}>
      <Paper sx={{ padding: 6 }}>
        <Typography variant='h4' mb={4}>
          Change Password
        </Typography>

        <form noValidate autoComplete='off' onSubmit={handleSubmit(onSubmit)}>
          <Box display='flex' flexDirection='column' gap={4}>
            {/* Old Password */}
            <Controller
              name='oldPassword'
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label='Old Password'
                  type={showOldPassword ? 'text' : 'password'}
                  {...field}
                  error={!!errors.oldPassword}
                  helperText={errors.oldPassword?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton onClick={() => setShowOldPassword(prev => !prev)} edge='end'>
                          {showOldPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              )}
            />

            {/* New Password */}
            <Controller
              name='newPassword'
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label='New Password'
                  type={showNewPassword ? 'text' : 'password'}
                  {...field}
                  error={!!errors.newPassword}
                  helperText={errors.newPassword?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton onClick={() => setShowNewPassword(prev => !prev)} edge='end'>
                          {showNewPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              )}
            />

            {/* Confirm Password */}
            <Controller
              name='confirmPassword'
              control={control}
              render={({ field }) => (
                <CustomTextField
                  fullWidth
                  label='Confirm Password'
                  type={showConfirmPassword ? 'text' : 'password'}
                  {...field}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position='end'>
                        <IconButton onClick={() => setShowConfirmPassword(prev => !prev)} edge='end'>
                          {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                        </IconButton>
                      </InputAdornment>
                    )
                  }}
                />
              )}
            />

            {/* Pattern Input Component */}
            <Box sx={{ marginTop: 2 }}>
              <Pattern handlePatternChnage={value => setPattern(value)} />
            </Box>

            {/* Submit Button */}
            <Button
              variant='contained'
              type='submit'
              disabled={isPending}
              startIcon={isPending ? <CircularProgress size={20} color='inherit' /> : null}
            >
              {isPending ? 'Changing...' : 'Submit'}
            </Button>
          </Box>
        </form>
      </Paper>
    </Container>
  )
}

export default ChangePassword
