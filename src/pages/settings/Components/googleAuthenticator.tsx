import React, { useState } from 'react'
import { useEnableDisable2FAAuthonication } from 'src/service/authService'
import { CircularProgress, Box, Checkbox } from '@mui/material'
import { useAuth } from 'src/hooks/useAuth'
import toast from 'react-hot-toast'
import { UserDataType } from 'src/context/types'

export default function GoogleAuthSection() {
  const auth = useAuth()
  const [authData, setAuthdata] = useState<any>(null)

  const { mutate, isPending } = useEnableDisable2FAAuthonication({
    onSuccess: (response: any) => {
      setAuthdata(response)

      const status = response?.data?.secret ? true : false

    auth.setUser({
  ...(auth.user as UserDataType),
  twoFactorEnabled: status
})
      toast.success(response.message)
    },

    onError: (err: any) => {
      const message =
        err?.response?.data?.message ??
        'Two-factor authentication update failed'

      toast.error(message)
    }
  })

  const setup2FAAuth = (checked: boolean) => {
    mutate(checked)
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      {/* Toggle */}
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <p>Enable / Disable 2FA:</p>

        {isPending ? (
          <CircularProgress size={24} />
        ) : (
          <Checkbox
            checked={auth?.user?.twoFactorEnabled ?? false}
            onChange={(e) => setup2FAAuth(e.target.checked)}
          />
        )}
      </Box>

      {/* QR CODE */}
      {authData?.data?.qrCodeImage && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <p>Scan the QR code with Google Authenticator:</p>

          <img
            src={authData.data.qrCodeImage}
            alt="QR Code"
            style={{
              width: 180,
              height: 180,
              objectFit: 'contain',
              border: '1px solid #ddd',
              borderRadius: 8
            }}
          />
        </Box>
      )}
    </Box>
  )
}