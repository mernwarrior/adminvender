import { useState, ReactNode } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import {
  Box,
  Button,
  Typography,
  useMediaQuery,
  CircularProgress
} from '@mui/material';
import { styled, useTheme } from '@mui/material/styles';

import CustomTextField from 'src/@core/components/mui/text-field';
import Icon from 'src/@core/components/icon';
import BlankLayout from 'src/@core/layouts/BlankLayout';
import FooterIllustrationsV2 from 'src/views/pages/auth/FooterIllustrationsV2';
import toast from 'react-hot-toast';

import {
  useForgotPassword,
  useVerifyOtp,
  useResetPassword
} from 'src/service/authService';

const ForgotPasswordIllustration = styled('img')(({ theme }) => ({
  zIndex: 2,
  maxHeight: 650,
  marginTop: theme.spacing(12),
  marginBottom: theme.spacing(12),
  [theme.breakpoints.down(1540)]: { maxHeight: 550 },
  [theme.breakpoints.down('lg')]: { maxHeight: 500 }
}));

const RightWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  [theme.breakpoints.up('md')]: { maxWidth: 450 },
  [theme.breakpoints.up('lg')]: { maxWidth: 600 },
  [theme.breakpoints.up('xl')]: { maxWidth: 750 }
}));

const LinkStyled = styled(Link)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  textDecoration: 'none',
  justifyContent: 'center',
  color: theme.palette.primary.main,
  fontSize: theme.typography.body1.fontSize
}));

const getValidationSchema = (step: number) => {
  switch (step) {
    case 1:
      return Yup.object({
        email: Yup.string().email('Invalid email').required('Email is required')
      });
    case 2:
      return Yup.object({
        otp: Yup.string().matches(/^\d{6}$/, 'OTP must be 6 digits').required('OTP is required')
      });
    case 3:
      return Yup.object({
        password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
        confirmPassword: Yup.string()
          .oneOf([Yup.ref('password')], 'Passwords must match')
          .required('Confirm your password')
      });
    default:
      return Yup.object({});
  }
};

const ForgotPassword = () => {
  const theme = useTheme();
  const hidden = useMediaQuery(theme.breakpoints.down('md'));
  const router = useRouter();

  const [step, setStep] = useState(1);
  const [userId, setUserId] = useState('');
  const [resetToken, setResetToken] = useState('');
  const [loading, setLoading] = useState(false);

  const { mutateAsync: sendEmail } = useForgotPassword();
  const { mutateAsync: verifyUserOtp } = useVerifyOtp();
  const { mutateAsync: performResetPassword } = useResetPassword();

  const formik = useFormik({
    initialValues: {
      email: '',
      otp: '',
      password: '',
      confirmPassword: ''
    },
    validationSchema: getValidationSchema(step),
    enableReinitialize: true,
    onSubmit: async values => {
      setLoading(true);
      try {
        if (step === 1) {
          const res = await sendEmail(values.email);
          setUserId(values.email); 
          toast.success('OTP sent to your email');
          setStep(2);
        } else if (step === 2) {
          const res = await verifyUserOtp({email: userId,  otp: values.otp });
          setResetToken(res.resetToken);
          toast.success('OTP verified successfully');
          setStep(3);
        } else if (step === 3) {
          await performResetPassword({
            newPassword: values.password,
           email: userId, 
            resetToken
          });
          toast.success('Password reset successfully');
          router.push('/login');
        }
      } catch (err: any) {
        toast.error(err?.response?.data?.message || 'Something went wrong');
      } finally {
        setLoading(false);
      }
    }
  });

  return (
    <Box className='content-right' sx={{ backgroundColor: 'background.paper' }}>
      {!hidden && (
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            position: 'relative',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '20px',
            backgroundColor: 'customColors.bodyBg',
            margin: theme => theme.spacing(8, 0, 8, 8)
          }}
        >
          <ForgotPasswordIllustration
            alt='forgot-password-illustration'
            src={`/images/pages/auth-v2-forgot-password-illustration-${theme.palette.mode}.png`}
          />
          <FooterIllustrationsV2 />
        </Box>
      )}

      <RightWrapper>
        <Box
          sx={{
            p: [6, 12],
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <Box sx={{ width: '100%', maxWidth: 400 }}>
            <Typography variant='h5' sx={{ mb: 4, fontWeight: 500 }}>
              {step === 1 && 'Forgot Password?'}
              {step === 2 && 'Verify OTP'}
              {step === 3 && 'Set New Password'}
            </Typography>

            <form onSubmit={formik.handleSubmit}>
              {step === 1 && (
                <CustomTextField
                  fullWidth
                  id='email'
                  name='email'
                  label='Email'
                  value={formik.values.email}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.email && Boolean(formik.errors.email)}
                  helperText={formik.touched.email && formik.errors.email}
                  sx={{ mb: 4 }}
                />
              )}

              {step === 2 && (
                <CustomTextField
                  fullWidth
                  id='otp'
                  name='otp'
                  label='Enter OTP'
                  value={formik.values.otp}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.otp && Boolean(formik.errors.otp)}
                  helperText={formik.touched.otp && formik.errors.otp}
                  sx={{ mb: 4 }}
                />
              )}

              {step === 3 && (
                <>
                  <CustomTextField
                    fullWidth
                    id='password'
                    name='password'
                    label='New Password'
                    type='password'
                    value={formik.values.password}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.password && Boolean(formik.errors.password)}
                    helperText={formik.touched.password && formik.errors.password}
                    sx={{ mb: 4 }}
                  />
                  <CustomTextField
                    fullWidth
                    id='confirmPassword'
                    name='confirmPassword'
                    label='Confirm Password'
                    type='password'
                    value={formik.values.confirmPassword}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.confirmPassword && Boolean(formik.errors.confirmPassword)}
                    helperText={formik.touched.confirmPassword && formik.errors.confirmPassword}
                    sx={{ mb: 4 }}
                  />
                </>
              )}

              <Button fullWidth type='submit' variant='contained' disabled={loading}>
                {loading ? (
                  <CircularProgress size={24} sx={{ color: 'white' }} />
                ) : step === 1 ? (
                  'Send OTP'
                ) : step === 2 ? (
                  'Verify OTP'
                ) : (
                  'Reset Password'
                )}
              </Button>

              <Typography sx={{ mt: 3, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <LinkStyled href='/login'>
                  <Icon fontSize='1.25rem' icon='tabler:chevron-left' />
                  Back to login
                </LinkStyled>
              </Typography>
            </form>
          </Box>
        </Box>
      </RightWrapper>
    </Box>
  );
};

ForgotPassword.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>;
ForgotPassword.guestGuard = true;

export default ForgotPassword;
