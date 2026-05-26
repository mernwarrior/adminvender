import { ReactNode } from 'react'
import BlankLayout from 'src/@core/layouts/BlankLayout'
import LoginPageContent from 'src/views/components/forms/LoginForm'

const LoginPageWrapper = () => {
  return (
    <LoginPageContent />
  )
}

LoginPageWrapper.getLayout = (page: ReactNode) => <BlankLayout>{page}</BlankLayout>
LoginPageWrapper.guestGuard = true

export default LoginPageWrapper
