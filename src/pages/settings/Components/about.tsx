'use client'

import React, { useEffect } from 'react'
import {
    Grid,
    Paper,
    Button,
    Typography,
    CircularProgress,
    Box,
} from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import toast from 'react-hot-toast'


import { useFetchAboutSetting, useUpdateAboutSetting } from 'src/service/SettingService'
import { AboutFormValues } from 'src/types/SettingsType'
import RichEditor from 'src/utils/RichEditor'



// ─── About Page ───────────────────────────────────────────────────────────────

export default function AboutPage() {
    const { data, isLoading, refetch } = useFetchAboutSetting()

    const { control, handleSubmit, reset } = useForm<AboutFormValues>({
        defaultValues: { description: '' }
    })

    const { mutate, isPending } = useUpdateAboutSetting({
        onSuccess: () => { toast.success('About page updated successfully'); refetch() },
        onError: () => { toast.error('Failed to update. Please try again.') }
    })

    useEffect(() => {
        if (!data) return
        reset({ description: data.description || '' })
    }, [data, reset])

    const onSubmit = (values: AboutFormValues) => {
        if (!data?._id) return
        mutate({ id: data._id, payload: { description: values.description } })
    }

   

    return (
        <Grid container spacing={4}>
            <Grid item xs={12}>
                <Typography sx={{ p: { xs: 2, md: 3 } }}>

                 

                    {isLoading ? (
                        <Box display='flex' justifyContent='center' py={8}><CircularProgress /></Box>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={3}>

                                {/* Editor */}
                                <Grid item xs={12}>
                                   
                                    <Controller
                                        name='description'
                                        control={control}
                                        rules={{ required: 'Description is required' }}
                                        render={({ field, fieldState }) => (
                                            <>
                                                <RichEditor value={field.value} onChange={field.onChange} />
                                                {fieldState.error && (
                                                    <Typography variant='caption' color='error' mt={0.5} display='block'>
                                                        {fieldState.error.message}
                                                    </Typography>
                                                )}
                                            </>
                                        )}
                                    />
                                </Grid>


                                {/* Save */}
                                <Grid item xs={12}>
                                    <Box display='flex' justifyContent='flex-end'>
                                        <Button type='submit' variant='contained' disabled={isPending} size='large' sx={{ minWidth: 160 }}>
                                            {isPending ? 'Saving...' : 'Save Changes'}
                                        </Button>
                                    </Box>
                                </Grid>

                            </Grid>
                        </form>
                    )}
                </Typography>
            </Grid>
        </Grid>
    )
}