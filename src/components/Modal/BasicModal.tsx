'use client'

import React from 'react'
import { Dialog, DialogContent } from '@mui/material'

interface BasicModalProps {
  open: boolean

  children: React.ReactNode
  onClose: () => void
  fullWidth?: boolean
}

const BasicModal: React.FC<BasicModalProps> = ({ open, children, fullWidth, onClose }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth={'md'} fullWidth={fullWidth}>
      <DialogContent dividers>{children}</DialogContent>
    </Dialog>
  )
}

export default BasicModal
