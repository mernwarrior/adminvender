'use client'

import React, { useEffect, useState } from 'react'
import {
    Grid,
    Paper,
    Button,
    Typography,
    CircularProgress,
    Switch,
    FormControlLabel,
    InputAdornment,
    IconButton,
    Box,
    Divider,
    Chip
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useFetchSmtpSettings, useUpdateSmtpSettings, useTestSmtpSettings } from 'src/service/SmtpService'
import { SmtpFormValues } from 'src/types/smtpTypes'
import CustomTextField from 'src/@core/components/mui/text-field'

export default function SmtpSettingsPage() {
    const [showPassword, setShowPassword] = useState(false)
    const [testEmail, setTestEmail] = useState('')

    const { data, isLoading, refetch } = useFetchSmtpSettings()

    const { control, handleSubmit, reset } = useForm<SmtpFormValues>({
        defaultValues: {
            host: '',
            port: 587,
            secure: false,
            username: '',
            password: '',
            fromEmail: '',
            fromName: 'RaffalStar'
        }
    })

    // ─── Populate form when data loads ───────────────────────────────────────
    useEffect(() => {
        if (!data) return
        reset({
            host: data.host || '',
            port: data.port || 587,
            secure: data.secure || false,
            username: data.username || '',
            password: '',           // password kabhi prefill mat karo
            fromEmail: data.fromEmail || '',
            fromName: data.fromName || 'RaffalStar'
        })
    }, [data, reset])

    // ─── Save Mutation ────────────────────────────────────────────────────────
    const { mutate: saveSmtp, isPending: isSaving } = useUpdateSmtpSettings({
        onSuccess: () => {
            toast.success('SMTP settings saved successfully!')
            refetch()
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.message || 'Failed to save SMTP settings')
        }
    })

    // ─── Test Mutation ────────────────────────────────────────────────────────
    const { mutate: testSmtp, isPending: isTesting } = useTestSmtpSettings({
        onSuccess: (res: any) => {
            toast.success(res.message || 'Test email sent!')
        },
        onError: (error: any) => {
            toast.error(error?.response?.data?.message || 'SMTP test failed')
        }
    })

    const onSubmit = (values: SmtpFormValues) => {
        saveSmtp(values)
    }

    const handleTest = () => {
        if (!testEmail) {
            toast.error('Please enter a test email address')
            return
        }
        testSmtp({ testEmail })
    }

    // ─── Render ───────────────────────────────────────────────────────────────
    return (
        <Grid container spacing={4}>
            <Grid item xs={12}>
                <Typography sx={{ p: 3 }}>

                    {/* Header */}
                    <Box display='flex' alignItems='center' justifyContent='space-between' mb={2}>
                        <Typography variant='h6'>SMTP Email Settings</Typography>
                        {data && (
                            <Chip
                                label='Configured'
                                color='success'
                                size='small'
                                variant='outlined'
                            />
                        )}
                    </Box>

                    <Typography variant='body2' color='text.secondary' mb={3}>
                      Configure the setup from the Admin Panel — there’s no need to modify the .env file.
                    </Typography>

                    <Divider sx={{ mb: 3 }} />

                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={3}>

                                {/* Host */}
                                <Grid item xs={12} sm={8}>
                                    <Controller
                                        name='host'
                                        control={control}
                                        rules={{ required: 'Host is required' }}
                                        render={({ field, fieldState }) => (
                                            <CustomTextField
                                                label='SMTP Host'
                                                placeholder='e.g. smtp.gmail.com'
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Port */}
                                <Grid item xs={12} sm={4}>
                                    <Controller
                                        name='port'
                                        control={control}
                                        rules={{ required: 'Port is required' }}
                                        render={({ field, fieldState }) => (
                                            <CustomTextField
                                                label='Port'
                                                placeholder='587'
                                                type='number'
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Secure Toggle */}
                                <Grid item xs={12}>
                                    <Controller
                                        name='secure'
                                        control={control}
                                        render={({ field }) => (
                                            <FormControlLabel
                                                control={
                                                    <Switch
                                                        checked={field.value}
                                                        onChange={field.onChange}
                                                        color='primary'
                                                    />
                                                }
                                                label={
                                                    <Typography variant='body2'>
                                                     Turn Secure (SSL) ON for Port 465, and keep it OFF for Port 587.
                                                    </Typography>
                                                }
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Username */}
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='username'
                                        control={control}
                                        rules={{ required: 'Username is required' }}
                                        render={({ field, fieldState }) => (
                                            <CustomTextField
                                                label='Username (Email)'
                                                placeholder='you@gmail.com'
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Password */}
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='password'
                                        control={control}
                                        rules={{ required: 'Password is required' }}
                                        render={({ field, fieldState }) => (
                                            <CustomTextField
                                                label='App Password'
                                                placeholder='Gmail App Password'
                                                fullWidth
                                                type={showPassword ? 'text' : 'password'}
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                InputProps={{
                                                    endAdornment: (
                                                        <InputAdornment position='end'>
                                                            <IconButton
                                                                onClick={() => setShowPassword(!showPassword)}
                                                                edge='end'
                                                                size='small'
                                                            >
                                                                {showPassword ? '🙈' : '👁️'}
                                                            </IconButton>
                                                        </InputAdornment>
                                                    )
                                                }}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* From Email */}
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='fromEmail'
                                        control={control}
                                        rules={{ required: 'From email is required' }}
                                        render={({ field, fieldState }) => (
                                            <CustomTextField
                                                label='From Email'
                                                placeholder='you@gmail.com'
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* From Name */}
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='fromName'
                                        control={control}
                                        rules={{ required: 'From name is required' }}
                                        render={({ field, fieldState }) => (
                                            <CustomTextField
                                                label='From Name'
                                                placeholder='RaffalStar'
                                                fullWidth
                                                error={!!fieldState.error}
                                                helperText={fieldState.error?.message}
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Save Button */}
                                <Grid item xs={12}>
                                    <Button
                                        type='submit'
                                        variant='contained'
                                        disabled={isSaving}
                                        sx={{ mr: 2 }}
                                    >
                                        {isSaving ? 'Saving...' : 'Save Settings'}
                                    </Button>
                                </Grid>

                                {/* Divider */}
                                <Grid item xs={12}>
                                    <Divider>
                                        <Typography variant='caption' color='text.secondary'>
                                            Test Email
                                        </Typography>
                                    </Divider>
                                </Grid>

                                {/* Test Email Section */}
                                <Grid item xs={12} sm={8}>
                                    <CustomTextField
                                        label='Send Test Email To'
                                        placeholder='test@gmail.com'
                                        fullWidth
                                        value={testEmail}
                                        onChange={(e: any) => setTestEmail(e.target.value)}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={4} display='flex' alignItems='flex-end'>
                                    <Button
                                        variant='outlined'
                                        color='secondary'
                                        fullWidth
                                        disabled={isTesting}
                                        onClick={handleTest}
                                    >
                                        {isTesting ? 'Sending...' : '📧 Send Test Email'}
                                    </Button>
                                </Grid>

                            </Grid>
                        </form>
                    )}
                </Typography>
            </Grid>
        </Grid>
    )
}