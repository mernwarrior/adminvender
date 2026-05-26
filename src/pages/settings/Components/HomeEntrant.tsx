'use client'

import React, { useEffect, useState } from 'react'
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
import { useFetchEntrantSetting, useUpdateEntSetting } from 'src/service/SettingService'
import ImageUpload from 'src/utils/ImageUpload'
import { BASE_URL } from 'src/configs/axios.config'

// ─── Types ────────────────────────────────────────────────────────────────────

type Section = 'hero' | 'featuredRaffles' | 'numbersSpeak' | 'toolsSection' | 'startRaffleSection'

interface HeroFormValues {
    title: string
    subtitle: string
    trustText: string
    bgImage: { file: File | null; preview: string } | null
    smallDesc:string
}

type FormValues = {
    hero: {
        title: string
        subtitle: string
        trustText: string
        bgImage: { file: File | null; preview: string } | null
        smallDesc:string
    }
    featuredRaffles: {
        title: string
        description: string
    }
    numbersSpeak: {
        title: string
        items: { value: string; label: string }[]
    }
    toolsSection: {
        title: string
        items: { icon: string | { file: File | null; preview: string }; title: string; description: string }[]
    }
    startRaffleSection: {
        smallHeading: string
        titleHeading: string
        description: string
    }
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function HomeEntrant() {
    const [section, setSection] = useState<Section>('hero')

    const { data, isLoading, refetch } = useFetchEntrantSetting()

    const { control, handleSubmit, reset } = useForm<FormValues>({
        defaultValues: {
            hero: { title: '', subtitle: '', trustText: '', bgImage: null ,smallDesc:''},
            featuredRaffles: { title: '', description: '' },
            numbersSpeak: { title: '', items: [] },
            toolsSection: { title: '', items: [] },
            startRaffleSection: { smallHeading: '', titleHeading: '', description: '' }
        }
    })

    // Field arrays
    const { fields: numberFields, append: appendNumber, remove: removeNumber } = useFieldArray({
        control,
        name: 'numbersSpeak.items'
    })

    const { fields: toolsFields, append: appendTool, remove: removeTool } = useFieldArray({
        control,
        name: 'toolsSection.items'
    })

    const { mutate, isPending } = useUpdateEntSetting({
        onSuccess: () => {
            toast.success('Updated successfully')
            refetch()
        }
    })

    // Populate form when data loads
    useEffect(() => {
        if (!data) return

        reset({
            hero: {
                title: data.hero?.title || '',
                subtitle: data.hero?.subtitle || '',
                trustText: data.hero?.trustText || '',
                  smallDesc: data.hero?.smallDesc || '',
                bgImage: data.hero?.bgImage
                    ? { file: null, preview: `${BASE_URL}/${data.hero.bgImage}` }
                    : null
            },
            featuredRaffles: {
                title: data.featuredRaffles?.title || '',
                description: data.featuredRaffles?.description || ''
            },
            numbersSpeak: {
                title: data.numbersSpeak?.title || '',
                items:
                    data.numbersSpeak?.items?.map((item: { value: string; label: string }) => ({
                        value: item.value,
                        label: item.label
                    })) || []
            },
            toolsSection: {
                title: data.toolsSection?.title || '',
                items:
                    data.toolsSection?.items?.map(
                        (item: { icon: string; title: string; description: string }) => ({
                            icon: item.icon
                                ? { file: null, preview: `${BASE_URL}/${item.icon}` }
                                : { file: null, preview: '' },
                            title: item.title,
                            description: item.description
                        })
                    ) || []
            },
            startRaffleSection: {
                smallHeading: data.startRaffleSection?.smallHeading || '',
                titleHeading: data.startRaffleSection?.titleHeading || '',
                description: data.startRaffleSection?.description || ''
            }
        })
    }, [data, reset])

    const onSubmit = (values: FormValues) => {
        if (!data?._id) return

        const formData = new FormData()

        // Hero
        formData.append('title', values.hero.title)
        formData.append('subtitle', values.hero.subtitle)
        formData.append('trustText', values.hero.trustText)
          formData.append('smallDesc', values.hero.smallDesc)
        if (values.hero.bgImage?.file) {
            formData.append('bgImage', values.hero.bgImage.file)
        }

        // Featured Raffles
        formData.append('featuredTitle', values.featuredRaffles.title)
        formData.append('featuredDescription', values.featuredRaffles.description)

        // Numbers Speak
        formData.append('numbersSpeakTitle', values.numbersSpeak.title)
        formData.append('numbersSpeakItems', JSON.stringify(values.numbersSpeak.items))

        formData.append('toolsSectionTitle', values.toolsSection.title)

        const toolsItemsClean = values.toolsSection.items.map((item) => {
            const icon = item.icon as any

            let iconPath = ''
            if (typeof icon === 'string') {
                iconPath = icon
            } else if (icon?.file) {
                iconPath = '' // new file, sent separately
            } else if (icon?.preview) {
                iconPath = icon.preview.replace(`${BASE_URL}/`, '')
            }

            return { title: item.title, description: item.description, icon: iconPath }
        })

        formData.append('toolsSectionItems', JSON.stringify(toolsItemsClean))

        values.toolsSection.items.forEach((item, index) => {
            const icon = item.icon as any
            if (icon?.file) {
                formData.append(`toolsIcon_${index}`, icon.file)
            }
        })

        // Start Raffle Section
        formData.append('startRaffleSmallHeading', values.startRaffleSection.smallHeading)
        formData.append('startRaffleTitleHeading', values.startRaffleSection.titleHeading)
        formData.append('startRaffleDescription', values.startRaffleSection.description)

        mutate({ id: data._id, payload: formData })
    }

    const sectionLabel: Record<Section, string> = {
        hero: 'Hero Section',
        featuredRaffles: 'Featured Raffles',
        numbersSpeak: 'Numbers Speak',
        toolsSection: 'Tools Section',
        startRaffleSection: 'Start Raffle Section'
    }

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <Grid container spacing={4}>

            {/* ── Sidebar ── */}
            <Grid item xs={12} md={3}>
                <Paper sx={{ p: 2 }}>
                    {(Object.keys(sectionLabel) as Section[]).map(key => (
                        <Button
                            key={key}
                            fullWidth
                            sx={{ mb: 1, justifyContent: 'flex-start' }}
                            variant={section === key ? 'contained' : 'text'}
                            onClick={() => setSection(key)}
                        >
                            {sectionLabel[key]}
                        </Button>
                    ))}
                </Paper>
            </Grid>

            {/* ── Main Form ── */}
            <Grid item xs={12} md={9}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant='h6' mb={2}>
                        {sectionLabel[section]} Settings
                    </Typography>

                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={2}>

                                {/* ════════════════════════════════
                                    HERO
                                ════════════════════════════════ */}
                                {section === 'hero' && (
                                    <>
                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='hero.title'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Title' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='hero.subtitle'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Subtitle' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='hero.trustText'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Trust Text' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>
                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='hero.smallDesc'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Small Descriptions' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12}>
                                            <Controller
                                                name='hero.bgImage'
                                                control={control}
                                                render={({ field }) => {
                                                    const value =
                                                        (field.value as HeroFormValues['bgImage']) ||
                                                        { file: null, preview: '' }

                                                    return (
                                                        <ImageUpload
                                                            label='Background Image'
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
                                    </>
                                )}

                                {/* ════════════════════════════════
                                    FEATURED RAFFLESs
                                ════════════════════════════════ */}
                                {section === 'featuredRaffles' && (
                                    <>
                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='featuredRaffles.title'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Title' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='featuredRaffles.description'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Description' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>
                                    </>
                                )}

                                {/* ════════════════════════════════
                                    NUMBERS SPEAK
                                ════════════════════════════════ */}
                                {section === 'numbersSpeak' && (
                                    <>
                                        <Grid item xs={12}>
                                            <Controller
                                                name='numbersSpeak.title'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Section Title' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12}>
                                            <Box
                                                display='flex'
                                                alignItems='center'
                                                justifyContent='space-between'
                                                mb={1}
                                            >
                                                <Typography variant='subtitle2' color='text.secondary'>
                                                    Stat Item
                                                </Typography>
                                                <Button
                                                    size='small'
                                                    variant='outlined'
                                                    onClick={() => appendNumber({ value: '', label: '' })}
                                                >
                                                    + Add Item
                                                </Button>
                                            </Box>

                                            {numberFields.length === 0 && (
                                                <Typography
                                                    variant='body2'
                                                    color='text.disabled'
                                                    sx={{ py: 2, textAlign: 'center' }}
                                                >
                                                    No items yet. Click "Add Item" to add a stat.
                                                </Typography>
                                            )}

                                            {numberFields.map((field, index) => (
                                                <Box key={field.id} sx={{ mb: 2 }}>
                                                    <Grid container spacing={2} alignItems='center'>
                                                        <Grid item xs={12} sm={5}>
                                                            <Controller
                                                                name={`numbersSpeak.items.${index}.value`}
                                                                control={control}
                                                                render={({ field }) => (
                                                                    <CustomTextField
                                                                        label={`Value #${index + 1}`}
                                                                        placeholder='e.g. +£57 million'
                                                                        fullWidth
                                                                        {...field}
                                                                    />
                                                                )}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={5}>
                                                            <Controller
                                                                name={`numbersSpeak.items.${index}.label`}
                                                                control={control}
                                                                render={({ field }) => (
                                                                    <CustomTextField
                                                                        label={`Label #${index + 1}`}
                                                                        placeholder='e.g. in prizes given'
                                                                        fullWidth
                                                                        {...field}
                                                                    />
                                                                )}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={2}>
                                                            <IconButton
                                                                color='error'
                                                                size='small'
                                                                title='Remove item'
                                                                onClick={() => removeNumber(index)}
                                                            >
                                                                ✕
                                                            </IconButton>
                                                        </Grid>
                                                    </Grid>

                                                    {index < numberFields.length - 1 && (
                                                        <Divider sx={{ mt: 2 }} />
                                                    )}
                                                </Box>
                                            ))}
                                        </Grid>
                                    </>
                                )}

                                {/* ════════════════════════════════
                                    TOOLS SECTION
                                ════════════════════════════════ */}
                                {section === 'toolsSection' && (
                                    <>
                                        <Grid item xs={12}>
                                            <Controller
                                                name='toolsSection.title'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField label='Section Title' fullWidth {...field} />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12}>
                                            <Box
                                                display='flex'
                                                alignItems='center'
                                                justifyContent='space-between'
                                                mb={1}
                                            >
                                                <Typography variant='subtitle2' color='text.secondary'>
                                                    Tool Items
                                                </Typography>
                                                <Button
                                                    size='small'
                                                    variant='outlined'
                                                    onClick={() =>
                                                        appendTool({ icon: '', title: '', description: '' })
                                                    }
                                                >
                                                    + Add Tool
                                                </Button>
                                            </Box>

                                            {toolsFields.length === 0 && (
                                                <Typography
                                                    variant='body2'
                                                    color='text.disabled'
                                                    sx={{ py: 2, textAlign: 'center' }}
                                                >
                                                    No tools yet. Click "Add Tool" to add one.
                                                </Typography>
                                            )}

                                            {toolsFields.map((field, index) => (
                                                <Box key={field.id} sx={{ mb: 2 }}>
                                                    <Grid container spacing={2} alignItems='center'>
                                                        <Grid item xs={12} sm={2}>
                                                            <Controller
                                                                name={`toolsSection.items.${index}.icon`}
                                                                control={control}
                                                                render={({ field }) => {
                                                                    const val = field.value as any
                                                                    const iconValue = typeof val === 'string'
                                                                        ? { file: null, preview: val.startsWith('http') || val.startsWith('/') ? val : '' }
                                                                        : (val || { file: null, preview: '' })

                                                                    return (
                                                                        <ImageUpload
                                                                            label='Icon'
                                                                            file={iconValue.file}
                                                                            preview={iconValue.preview}
                                                                            onChange={(file, preview) => field.onChange({ file, preview })}
                                                                        />
                                                                    )
                                                                }}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={3}>
                                                            <Controller
                                                                name={`toolsSection.items.${index}.title`}
                                                                control={control}
                                                                render={({ field }) => (
                                                                    <CustomTextField
                                                                        label='Title'
                                                                        placeholder='e.g. Fast'
                                                                        fullWidth
                                                                        {...field}
                                                                    />
                                                                )}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={5}>
                                                            <Controller
                                                                name={`toolsSection.items.${index}.description`}
                                                                control={control}
                                                                render={({ field }) => (
                                                                    <CustomTextField
                                                                        label='Description'
                                                                        placeholder='e.g. Quick processing'
                                                                        fullWidth
                                                                        {...field}
                                                                    />
                                                                )}
                                                            />
                                                        </Grid>

                                                        <Grid item xs={12} sm={2}>
                                                            <IconButton
                                                                color='error'
                                                                size='small'
                                                                title='Remove tool'
                                                                onClick={() => removeTool(index)}
                                                            >
                                                                ✕
                                                            </IconButton>
                                                        </Grid>
                                                    </Grid>

                                                    {index < toolsFields.length - 1 && (
                                                        <Divider sx={{ mt: 2 }} />
                                                    )}
                                                </Box>
                                            ))}
                                        </Grid>
                                    </>
                                )}

                                {/* ════════════════════════════════
                                    START RAFFLE SECTION
                                ════════════════════════════════ */}
                                {section === 'startRaffleSection' && (
                                    <>
                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='startRaffleSection.smallHeading'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField
                                                        label='Small Heading'
                                                        placeholder='e.g. START TODAY'
                                                        fullWidth
                                                        {...field}
                                                    />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12} sm={6}>
                                            <Controller
                                                name='startRaffleSection.titleHeading'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField
                                                        label='Title Heading'
                                                        placeholder='e.g. Ready to Host Your First Raffle?'
                                                        fullWidth
                                                        multiline
                                                        minRows={2}
                                                        {...field}
                                                    />
                                                )}
                                            />
                                        </Grid>

                                        <Grid item xs={12}>
                                            <Controller
                                                name='startRaffleSection.description'
                                                control={control}
                                                render={({ field }) => (
                                                    <CustomTextField
                                                        label='Description'
                                                        placeholder='e.g. Join thousands of hosts generating extraordinary revenue...'
                                                        fullWidth
                                                        multiline
                                                        minRows={3}
                                                        {...field}
                                                    />
                                                )}
                                            />
                                        </Grid>
                                    </>
                                )}

                                {/* ── Save Button ── */}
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