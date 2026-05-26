'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Modal, Box, IconButton } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'

interface ImageViewerProps {
    src: string
    alt?: string
    thumbWidth?: number
    thumbHeight?: number
    className?: string
}

const ImageViewer: React.FC<ImageViewerProps> = ({
    src,
    alt = 'Image',
    thumbWidth = 60,
    thumbHeight = 60,
    className = '',
}) => {
    const [imgSrc, setImgSrc] = useState(src);
    const fallbackImage = '/images/placeholder_image.png';
    const [open, setOpen] = useState(false)
    const handleOpen = () => setOpen(true)
    const handleClose = () => setOpen(false)

    return (
        <>
            <Image
                src={imgSrc}
                alt={alt}
                width={thumbWidth}
                height={thumbHeight}
                onClick={handleOpen}
                onError={() => setImgSrc(fallbackImage)}
                className={className}
                style={{ borderRadius: 10, cursor: "pointer" }}
            />
            <Modal open={open} onClose={handleClose} aria-labelledby="image-viewer-modal">
                <Box
                    sx={{
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transform: 'translate(-50%, -50%)',
                        bgcolor: 'background.paper',
                        boxShadow: 24,
                        p: 1,
                        borderRadius: 2,
                        maxHeight: '90vh',
                        maxWidth: '90vw',
                        outline: 'none',
                        padding: 6,
                    }}
                >
                    <IconButton
                        onClick={handleClose}
                        sx={{
                            position: 'absolute',
                            top: 4,
                            right: 4,
                            color: '#fff',
                            backgroundColor: 'rgba(0,0,0,0.5)',
                            '&:hover': { backgroundColor: 'rgba(0,0,0,0.7)' },
                        }}
                    >
                        <CloseIcon />
                    </IconButton>
                    <Image
                        src={src}
                        alt={alt}
                        width={800}
                        height={600}
                        style={{
                            maxWidth: '100%',
                            maxHeight: '90vh',
                            objectFit: 'contain',
                            borderRadius: '8px',
                        }}
                    />
                </Box>
            </Modal>
        </>
    )
}

export default ImageViewer
