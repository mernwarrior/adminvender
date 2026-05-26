'use client'

import { useState, SyntheticEvent, Fragment, ReactNode } from 'react'

// MUI
import Box from '@mui/material/Box'
import Badge from '@mui/material/Badge'
import Button from '@mui/material/Button'
import IconButton from '@mui/material/IconButton'
import { styled, Theme } from '@mui/material/styles'
import useMediaQuery from '@mui/material/useMediaQuery'
import MuiMenu, { MenuProps } from '@mui/material/Menu'
import MuiMenuItem, { MenuItemProps } from '@mui/material/MenuItem'
import Typography, { TypographyProps } from '@mui/material/Typography'

// Icon
import Icon from 'src/@core/components/icon'

// Scroll
import PerfectScrollbarComponent from 'react-perfect-scrollbar'

// Types
import { ThemeColor } from 'src/@core/layouts/types'
import { Settings } from 'src/@core/context/settingsContext'
import { CustomAvatarProps } from 'src/@core/components/mui/avatar/types'

// Components
import CustomChip from 'src/@core/components/mui/chip'
import CustomAvatar from 'src/@core/components/mui/avatar'

// Utils
import { getInitials } from 'src/@core/utils/get-initials'

// TYPES
export type NotificationsType = {
  meta: string
  title: string
  subtitle: string
  email?: string
} & (
  | { avatarAlt: string; avatarImg: string; avatarText?: never; avatarColor?: never; avatarIcon?: never }
  | { avatarText: string; avatarColor?: ThemeColor; avatarAlt?: never; avatarImg?: never; avatarIcon?: never }
  | { avatarIcon: ReactNode; avatarColor?: ThemeColor; avatarAlt?: never; avatarImg?: never; avatarText?: never }
)

interface Props {
  settings: Settings
  notifications: NotificationsType[]
  onLoadMore?: () => void
  hasMore?: boolean
  loading?: boolean
}

// MENU STYLE (no horizontal scroll)
const Menu = styled(MuiMenu)<MenuProps>(({ theme }) => ({
  '& .MuiMenu-paper': {
    width: 380,
    overflow: 'hidden',
    marginTop: theme.spacing(4.25),
  },
}))

const MenuItem = styled(MuiMenuItem)<MenuItemProps>(({ theme }) => ({
  paddingTop: theme.spacing(3),
  paddingBottom: theme.spacing(3),
  borderBottom: `1px solid ${theme.palette.divider}`,
}))

const PerfectScrollbar = styled(PerfectScrollbarComponent)({
  maxHeight: 349,
})

// AVATAR
const Avatar = styled(CustomAvatar)<CustomAvatarProps>({
  width: 38,
  height: 38,
})

// TEXT FIX (no overflow)
const MenuItemTitle = styled(Typography)<TypographyProps>({
  fontWeight: 500,
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
})

const MenuItemSubtitle = styled(Typography)<TypographyProps>({
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  WebkitLineClamp: 1,
  WebkitBoxOrient: 'vertical',
})

// SCROLL FIX
const ScrollWrapper = ({ children, hidden }: any) => {
  return hidden ? (
    <Box
      sx={{
        maxHeight: 349,
        overflowY: 'auto',
        overflowX: 'hidden',
      }}
    >
      {children}
    </Box>
  ) : (
    <PerfectScrollbar
      options={{
        wheelPropagation: false,
        suppressScrollX: true,
      }}
    >
      {children}
    </PerfectScrollbar>
  )
}

// COMPONENT
const NotificationDropdown = ({
  settings,
  notifications,
  onLoadMore,
  hasMore,
  loading,
}: Props) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null)

  const hidden = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down('lg')
  )

  const handleOpen = (e: SyntheticEvent) => {
    setAnchorEl(e.currentTarget as HTMLElement)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  const unreadCount = notifications.filter(
    (n: any) => n.avatarColor === 'primary'
  ).length

  // AVATAR RENDER
  const RenderAvatar = ({ notification }: any) => {
    if (notification.avatarImg) {
      return <Avatar src={notification.avatarImg} />
    } else if (notification.avatarIcon) {
      return (
        <Avatar color={notification.avatarColor}>
          {notification.avatarIcon}
        </Avatar>
      )
    } else {
      return (
        <Avatar color={notification.avatarColor}>
          {getInitials(notification.avatarText)}
        </Avatar>
      )
    }
  }

  return (
    <Fragment>
      {/* ICON */}
      <IconButton onClick={handleOpen}>
        <Badge
          color="error"
          variant="dot"
          invisible={!unreadCount}
        >
          <Icon icon="tabler:bell" />
        </Badge>
      </IconButton>

      {/* MENU */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleClose}
      >
        {/* HEADER */}
        <MenuItem>
          <Box
            sx={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
            }}
          >
            <Typography variant="h6">Notifications</Typography>
            <CustomChip
              size="small"
              color="primary"
              label={`${unreadCount} New`}
            />
          </Box>
        </MenuItem>

        {/* LIST */}
        <ScrollWrapper hidden={hidden}>
          {notifications.map((notification, index) => (
            <MenuItem key={index} onClick={handleClose}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  width: '100%',
                }}
              >
                <RenderAvatar notification={notification} />

                <Box sx={{ ml: 2.5, flex: 1, minWidth: 0 }}>
                  <MenuItemTitle
                    sx={{
                      fontWeight:
                        (notification as any).avatarColor === 'primary'
                          ? 600
                          : 400,
                    }}
                  >
                    {notification.title}
                  </MenuItemTitle>

                  <MenuItemSubtitle variant="body2">
                    {notification.subtitle}
                  </MenuItemSubtitle>

                  {notification.email && (
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {notification.email}
                    </Typography>
                  )}
                </Box>

                <Typography variant="caption" sx={{ ml: 1 }}>
                  {notification.meta}
                </Typography>
              </Box>
            </MenuItem>
          ))}
        </ScrollWrapper>

        {/* FOOTER */}
        <Box sx={{ p: 2 }}>
          {hasMore ? (
            <Button
              fullWidth
              variant="contained"
              onClick={() => onLoadMore?.()}
              disabled={loading}
            >
              {loading ? 'Loading...' : 'Load More'}
            </Button>
          ) : (
            <Typography textAlign="center" variant="body2">
              No more notifications
            </Typography>
          )}
        </Box>
      </Menu>
    </Fragment>
  )
}

export default NotificationDropdown