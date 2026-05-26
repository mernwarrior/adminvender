'use client'

// MUI
import Box from '@mui/material/Box'
import IconButton from '@mui/material/IconButton'

// Icons
import Icon from 'src/@core/components/icon'

// Types
import { Settings } from 'src/@core/context/settingsContext'

// Components
import UserDropdown from 'src/@core/layouts/components/shared-components/UserDropdown'
import NotificationDropdown from 'src/@core/layouts/components/shared-components/NotificationDropdown'

// Hooks
import { useAuth } from 'src/hooks/useAuth'
import { useNotifications } from 'src/service/notificationService'

import { useEffect, useState } from 'react'
import moment from 'moment'

interface Props {
  hidden: boolean
  settings: Settings
  toggleNavVisibility: () => void
  saveSettings: (values: Settings) => void
}

const AppBarContent = (props: Props) => {
  const { settings, hidden, toggleNavVisibility } = props
  const auth = useAuth()

  // 🔥 PAGINATION STATE
  const [page, setPage] = useState(1)
  const limit = 5

  const { data, isLoading } = useNotifications(page, limit)

  // 🔥 STORE ALL DATA
  const [allNotifications, setAllNotifications] = useState<any[]>([])

  useEffect(() => {
    if (data?.data) {
      setAllNotifications(prev =>
        page === 1 ? data.data : [...prev, ...data.data]
      )
    }
  }, [data])

  // 🔥 MAP DATA
  const notificationsData: any[] = allNotifications.map((item: any) => ({
    title:
      item.message.length > 70
        ? item.message.slice(0, 70) + '...'
        : item.message,

    subtitle: item.users?.firstName || 'Admin',
    email: item.users?.email || '',

    meta: moment(item.createdAt).fromNow(),

    avatarText: item.users?.firstName || 'A',
    avatarColor: item.isRead ? 'secondary' : 'primary',
  }))

  return (
    <Box
      sx={{
        width: '100%',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
      }}
    >
      {/* LEFT */}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {hidden && !settings.navHidden && (
          <IconButton onClick={toggleNavVisibility}>
            <Icon icon="tabler:menu-2" />
          </IconButton>
        )}

        <h5>Welcome back {auth?.user?.username}</h5>
      </Box>

      {/* RIGHT */}
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        {auth.user && (
          <>
            <NotificationDropdown
              settings={settings}
              notifications={notificationsData}
              onLoadMore={() => setPage(prev => prev + 1)}
              hasMore={
                allNotifications.length < (data?.totalCount || 0)
              }
              loading={isLoading}
            />
            <UserDropdown settings={settings} />
          </>
        )}
      </Box>
    </Box>
  )
}

export default AppBarContent