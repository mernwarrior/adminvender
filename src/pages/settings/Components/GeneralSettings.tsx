'use client'

import React, { useEffect } from 'react'
import {
    Grid,
    Paper,
    Button,
    Typography,
    CircularProgress,
    IconButton,
    Divider,
    Box
} from '@mui/material'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import toast from 'react-hot-toast'

import CustomTextField from 'src/@core/components/mui/text-field'
import ImageUpload from 'src/utils/ImageUpload'
import { BASE_URL } from 'src/configs/axios.config'
import { useFetchGeneralSetting, useUpdateGeneralSetting } from 'src/service/SettingService'

// ─── Types ────────────────────────────────────────────────────────────────────

type ImageField = { file: File | null; preview: string } | null

type FormValues = {
    footer: {
        logo: ImageField
        copyright: string
        socialMedia: {
            name: string
            url: string
        }[]
    }
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function GeneralHost() {
    const { data, isLoading, refetch } = useFetchGeneralSetting()

    const { control, handleSubmit, reset } = useForm<FormValues>({
        defaultValues: {
            footer: {
                logo: null,
                copyright: '',
                socialMedia: []
            }
        }
    })

    const {
        fields: socialFields,
        append: appendSocial,
        remove: removeSocial
    } = useFieldArray({
        control,
        name: 'footer.socialMedia'
    })

    const { mutate, isPending } = useUpdateGeneralSetting({
        onSuccess: () => {
            toast.success('Updated successfully')
            refetch()
        }
    })

    useEffect(() => {
        if (!data) return

        reset({
            footer: {
                logo: data.footer?.logo
                    ? { file: null, preview: `${BASE_URL}/${data.footer.logo}` }
                    : null,
                copyright: data.footer?.copyright || '',
                socialMedia:
                    data.footer?.socialMedia?.map((item: any) => ({
                        name: item.name || '',
                        url: item.url || '',
                    })) || []
            }
        })
    }, [data, reset])

    const onSubmit = (values: FormValues) => {
        if (!data?._id) return

        const formData = new FormData()

        formData.append('copyright', values.footer.copyright)

        if (values.footer.logo?.file) {
            formData.append('logo', values.footer.logo.file)
        } else if (values.footer.logo?.preview) {
            formData.append('logo', values.footer.logo.preview.replace(`${BASE_URL}/`, ''))
        }

        const socialMediaClean = values.footer.socialMedia.map((item) => ({
            name: item.name,
            url: item.url,
        }))

        formData.append('socialMedia', JSON.stringify(socialMediaClean))

        mutate({ id: data._id, payload: formData })
    }

    return (
        <Grid container spacing={4}>
            <Grid item xs={12}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant='h6' mb={2}>
                        Footer and Header Logo Settings
                    </Typography>

                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={2}>

                                {/* Logo */}
                                <Grid item xs={12} sm={12}>
                                    <Controller
                                        name='footer.logo'
                                        control={control}
                                        render={({ field }) => {
                                            const value = (field.value as ImageField) || { file: null, preview: '' }
                                            return (
                                                <ImageUpload
                                                    label='Raffal Logo'
                                                    file={value.file}
                                                    preview={value.preview}
                                                    onChange={(file, preview) =>
                                                        field.onChange({ file, preview })
                                                    }
                                                />
                                            )
                                        }}
                                    />
                                </Grid>

                                {/* Copyright */}
                                <Grid item xs={12} sm={12}>
                                    <Controller
                                        name='footer.copyright'
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                label='Copyright Text'
                                                placeholder='e.g. © 2025 Rafflestar'
                                                fullWidth
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* Social Media */}
                                <Grid item xs={12}>
                                    <Box
                                        display='flex'
                                        alignItems='center'
                                        justifyContent='space-between'
                                        mb={1}
                                    >
                                        <Typography variant='subtitle2' color='text.secondary'>
                                            Social Media Links
                                        </Typography>
                                        <Button
                                            size='small'
                                            variant='outlined'
                                            onClick={() => appendSocial({ name: '', url: '' })}
                                        >
                                            + Add Social
                                        </Button>
                                    </Box>

                                    {socialFields.length === 0 && (
                                        <Typography
                                            variant='body2'
                                            color='text.disabled'
                                            sx={{ py: 2, textAlign: 'center' }}
                                        >
                                            No social links yet. Click "Add Social" to add one.
                                        </Typography>
                                    )}

                                    {socialFields.map((field, index) => (
                                        <Box key={field.id} sx={{ mb: 2 }}>
                                            <Grid container spacing={2} alignItems='center'>

                                                {/* Name */}
                                                <Grid item xs={12} sm={4}>
                                                    <Controller
                                                        name={`footer.socialMedia.${index}.name`}
                                                        control={control}
                                                        render={({ field }) => (
                                                            <CustomTextField
                                                                label='Platform Name'
                                                                placeholder='e.g. facebook'
                                                                fullWidth
                                                                {...field}
                                                            />
                                                        )}
                                                    />
                                                </Grid>

                                                {/* URL */}
                                                <Grid item xs={12} sm={6}>
                                                    <Controller
                                                        name={`footer.socialMedia.${index}.url`}
                                                        control={control}
                                                        render={({ field }) => (
                                                            <CustomTextField
                                                                label='URL'
                                                                placeholder='e.g. https://facebook.com'
                                                                fullWidth
                                                                {...field}
                                                            />
                                                        )}
                                                    />
                                                </Grid>

                                                {/* Remove */}
                                                <Grid item xs={12} sm={2}>
                                                    <IconButton
                                                        color='error'
                                                        size='small'
                                                        title='Remove social link'
                                                        onClick={() => removeSocial(index)}
                                                    >
                                                        ✕
                                                    </IconButton>
                                                </Grid>
                                            </Grid>

                                            {index < socialFields.length - 1 && (
                                                <Divider sx={{ mt: 2 }} />
                                            )}
                                        </Box>
                                    ))}
                                </Grid>

                                {/* Save Button */}
                                <Grid item xs={12}>
                                    <Button type='submit' variant='contained' disabled={isPending}>
                                        {isPending ? 'Saving...' : 'Save'}
                                    </Button>
                                </Grid>

                            </Grid>
                        </form>
                    )}
                </Paper>
            </Grid>
        </Grid>
    )
}