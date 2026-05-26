'use client'

import React from 'react'
import { ReactCanvasPatternLock } from 'react-canvas-pattern-lock'
import Box from '@mui/material/Box'

type Props = {
  handlePatternChnage?: (pattern: string) => void
}
const Pattern: React.FC<Props> = ({ handlePatternChnage }) => {
  const handlePatternComplete = (pattern: number[]) => {
    console.log('Pattern:', pattern)
    if (handlePatternChnage) handlePatternChnage(pattern?.join(''))

    // You can handle pattern validation or submission here
  }

  return (
    <Box sx={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <ReactCanvasPatternLock width={300} height={300} onComplete={handlePatternComplete} hover />
    </Box>
  )
}

export default Pattern
