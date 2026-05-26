'use client'

import React, { useRef, useState } from 'react'
import { Box, IconButton, Typography, Dialog, DialogContent } from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import CloseIcon from '@mui/icons-material/Close'
interface ImageUploadProps {
  label?: string
  file: File | null
  preview: string
  onChange?: (file: File | null, preview: string) => void // optional for readonly
  height?: number
  disabled?: boolean
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  label = 'Upload Image',
  file,
  preview,
  onChange,
  height = 120,
  disabled = false,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null)
  const [openPreview, setOpenPreview] = useState(false)

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return
    const selected = e.target.files?.[0]
    if (!selected) return
    const url = URL.createObjectURL(selected)
    onChange?.(selected, url)
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    if (disabled) return
    e.preventDefault()
    const dropped = e.dataTransfer.files?.[0]
    if (!dropped) return
    const url = URL.createObjectURL(dropped)
    onChange?.(dropped, url)
  }
const isVideo = (file: File | null, preview: any) => {
  if (file) return file.type.startsWith('video')

  if (typeof preview === 'string') {
    return /\.(mp4|webm|ogg)$/i.test(preview)
  }

  return false
}
  return (
    <>
      <Box>
        <Typography fontSize={14} fontWeight={600} mb={1}>
          {label}
        </Typography>

        {/* Upload Box */}
        <Box
          onClick={() => !disabled && inputRef.current?.click()}
          onDragOver={e => e.preventDefault()}
          onDrop={handleDrop}
          sx={{
            height,
            border: '2px dashed #9e9e9e',
            borderRadius: 2,
            cursor: disabled ? 'default' : 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: preview ? 'transparent' : '#f8f8f8',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          <input
            type='file'
            ref={inputRef}
            accept="image/*,video/*"
            hidden
            onChange={handleFileSelect}
            disabled={disabled}
          />

          {/* Preview */}
          {preview && (
  <>
    {isVideo(file, preview) ? (
      <video
        src={preview}
        controls
        style={{
          height: '100%',
          width: '100%',
          objectFit: 'cover',
          borderRadius: 8,
        }}
        onClick={e => {
          e.stopPropagation()
          setOpenPreview(true)
        }}
      />
    ) : (
      <img
        src={preview}
        alt='preview'
        style={{
          height: '100%',
          width: '100%',
          objectFit: 'cover',
          borderRadius: 8,
        }}
        onClick={e => {
          e.stopPropagation()
          setOpenPreview(true)
        }}
      />
    )}

    {!disabled && (
      <IconButton
        size='small'
        onClick={e => {
          e.stopPropagation()
          onChange?.(null, '')
        }}
        sx={{
          position: 'absolute',
          top: 4,
          right: 4,
          background: 'rgba(0,0,0,0.5)',
          color: '#fff',
        }}
      >
        <DeleteIcon fontSize='small' />
      </IconButton>
    )}
  </>
)}

          {!preview && !disabled && (
            <Typography color='text.secondary'>Drag & Drop or Click to Upload</Typography>
          )}
        </Box>
      </Box>

      {/* FULL SCREEN PREVIEW */}
      <Dialog open={openPreview} onClose={() => setOpenPreview(false)} maxWidth='xl'>
        <IconButton
          onClick={() => setOpenPreview(false)}
          sx={{
            position: 'absolute',
            top: 10,
            right: 10,
            zIndex: 10,
            color: '#fff',
            background: 'rgba(0,0,0,0.5)',
          }}
        >
          <CloseIcon />
        </IconButton>

      <DialogContent sx={{ p: 0, background: '#000' }}>
  {isVideo(file, preview) ? (
    <video
      src={preview}
      controls
      style={{ width: '100%', height: '100%' }}
    />
  ) : (
    <img
      src={preview}
      alt='full-preview'
      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
    />
  )}
</DialogContent>
      </Dialog>
    </>
  )
}

export default ImageUpload