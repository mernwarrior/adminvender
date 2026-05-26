'use client'
import React, { useState } from 'react'
import { Dialog, DialogContent, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import moment from 'moment'

interface ImageViewerProps {
  src: string
  alt?: string
  width?: number
  height?: number
  style?: React.CSSProperties
   approvedAt?: string 
}

const ImageViewer2: React.FC<ImageViewerProps> = ({
  src,
  alt = 'image',
  width = 60,
  height = 60,
  style = {},
  approvedAt   // 👈 receive here
}) => {
  const [open, setOpen] = useState(false)

  return (
    <>
      {/* Thumbnail */}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={{
          borderRadius: 8,
          objectFit: 'cover',
          cursor: 'pointer',
          ...style
        }}
        onClick={() => setOpen(true)}
      />

      {/* Full Image Preview */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth='lg'>
        <IconButton
          onClick={() => setOpen(false)}
          sx={{ position: 'absolute', top: 10, right: 10, color: '#fff', zIndex: 10 }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent sx={{ p: 2, background: '#000', textAlign: 'center' }}>
          <img
            src={src}
            alt={alt}
            style={{
              width: '35vw',
              height: '35vh',
              objectFit: 'contain',
              display: 'block',
              margin: 'auto'
            }}
          />

          {/* 👇 Show only if available */}
        {approvedAt && (
  <p style={{ color: '#fff', marginTop: '10px', fontSize: '14px' }}>
    Approved Date: {moment(approvedAt).format('DD MMM YYYY, hh:mm A')}
  </p>
)}

          
        </DialogContent>
      </Dialog>
    </>
  )
}
export default ImageViewer2
