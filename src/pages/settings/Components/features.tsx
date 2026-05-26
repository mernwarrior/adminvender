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
import { useFetchFeatureSetting, useUpdateFeatureSetting } from 'src/service/SettingService'
import { FeatureFormValues } from 'src/types/SettingsType'

// ─── Component ────────────────────────────────────────────────────────────────

export default function HomeFeature() {
    const [activeCategory, setActiveCategory] = useState<number>(0)

    const { data, isLoading, refetch } = useFetchFeatureSetting()

    const { control, handleSubmit, reset, watch } = useForm<FeatureFormValues>({
        defaultValues: {
            pageHeading: '',
            heroSubtitle: '',
            categories: []
        }
    })

    const {
        fields: categoryFields,
        append: appendCategory,
        remove: removeCategory
    } = useFieldArray({
        control,
        name: 'categories'
    })

    const { mutate, isPending } = useUpdateFeatureSetting({
        onSuccess: () => {
            toast.success('Updated successfully')
            refetch()
        }
    })

    // Populate form when data loads
    useEffect(() => {
        if (!data) return

        reset({
            pageHeading: data.pageHeading || '',
            heroSubtitle: data.heroSubtitle || '',
            categories:
                data.categories?.map(category => ({
                    name: category.name || '',
                    features:
                        category.features?.map(feature => ({
                            title: feature.title || '',
                            description: feature.description || ''
                        })) || []
                })) || []
        })
    }, [data, reset])

    const onSubmit = (values: FeatureFormValues) => {
        if (!data?._id) return

        const payload = {
            pageHeading: values.pageHeading,
            heroSubtitle: values.heroSubtitle,
            categories: values.categories.map(category => ({
                name: category.name,
                features: category.features.map(feature => ({
                    title: feature.title,
                    description: feature.description
                }))
            }))
        }

        mutate({ id: data._id, payload })
    }

    const watchedCategories = watch('categories')

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <Grid container spacing={4}>

            {/* ── Sidebar ── */}
            <Grid item xs={12} md={3}>
                <Paper sx={{ p: 2 }}>
                    <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1, px: 1 }}>
                        Categories
                    </Typography>

                    {categoryFields.map((field, index) => (
                        <Button
                            key={field.id}
                            fullWidth
                            sx={{ mb: 1, justifyContent: 'flex-start' }}
                            variant={activeCategory === index ? 'contained' : 'text'}
                            onClick={() => setActiveCategory(index)}
                        >
                            {watchedCategories?.[index]?.name || `Category ${index + 1}`}
                        </Button>
                    ))}

                    <Button
                        fullWidth
                        size='small'
                        variant='outlined'
                        sx={{ mt: 1 }}
                        onClick={() => {
                            appendCategory({ name: '', features: [] })
                            setActiveCategory(categoryFields.length)
                        }}
                    >
                        + Add Category
                    </Button>
                </Paper>
            </Grid>

            {/* ── Main Form ── */}
            <Grid item xs={12} md={9}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant='h6' mb={2}>
                        Feature Settings
                    </Typography>

                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={2}>

                                {/* ── Page Heading ── */}
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='pageHeading'
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                label='Page Heading'
                                                placeholder='e.g. FEATURES'
                                                fullWidth
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* ── Hero Subtitle ── */}
                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='heroSubtitle'
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                label='Hero Subtitle'
                                                placeholder='e.g. Everything you need to create successful raffles.'
                                                fullWidth
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* ── Active Category Editor ── */}
                                {categoryFields.length === 0 && (
                                    <Grid item xs={12}>
                                        <Typography
                                            variant='body2'
                                            color='text.disabled'
                                            sx={{ py: 4, textAlign: 'center' }}
                                        >
                                            No categories yet. Click "+ Add Category" to get started.
                                        </Typography>
                                    </Grid>
                                )}

                                {categoryFields.length > 0 && categoryFields[activeCategory] && (
                                    <CategoryEditor
                                        key={categoryFields[activeCategory].id}
                                        categoryIndex={activeCategory}
                                        control={control}
                                        onRemoveCategory={() => {
                                            removeCategory(activeCategory)
                                            setActiveCategory(Math.max(0, activeCategory - 1))
                                        }}
                                    />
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

// ─── Category Editor Sub-component ────────────────────────────────────────────

function CategoryEditor({
    categoryIndex,
    control,
    onRemoveCategory
}: {
    categoryIndex: number
    control: any
    onRemoveCategory: () => void
}) {
    const {
        fields: featureFields,
        append: appendFeature,
        remove: removeFeature
    } = useFieldArray({
        control,
        name: `categories.${categoryIndex}.features`
    })

    return (
        <>
            {/* Category Name + Remove */}
            <Grid item xs={12}>
                <Box display='flex' alignItems='center' justifyContent='space-between' mb={1}>
                    <Typography variant='subtitle1' fontWeight={600}>
                        Category Details
                    </Typography>
                    <Button size='small' color='error' variant='outlined' onClick={onRemoveCategory}>
                        Remove Category
                    </Button>
                </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
                <Controller
                    name={`categories.${categoryIndex}.name`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Category Name'
                            placeholder='e.g. Raffles'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            {/* Features */}
            <Grid item xs={12}>
                <Box display='flex' alignItems='center' justifyContent='space-between' mb={1}>
                    <Typography variant='subtitle2' color='text.secondary'>
                        Feature Items
                    </Typography>
                    <Button
                        size='small'
                        variant='outlined'
                        onClick={() => appendFeature({ title: '', description: '' })}
                    >
                        + Add Feature
                    </Button>
                </Box>

                {featureFields.length === 0 && (
                    <Typography
                        variant='body2'
                        color='text.disabled'
                        sx={{ py: 2, textAlign: 'center' }}
                    >
                        No features yet. Click "+ Add Feature" to add one.
                    </Typography>
                )}

                {featureFields.map((featureField, featureIndex) => (
                    <Box key={featureField.id} sx={{ mb: 2 }}>
                        <Grid container spacing={2} alignItems='flex-start'>
                            <Grid item xs={12} sm={5}>
                                <Controller
                                    name={`categories.${categoryIndex}.features.${featureIndex}.title`}
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField
                                            label={`Title #${featureIndex + 1}`}
                                            placeholder='e.g. Automated draws'
                                            fullWidth
                                            {...field}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={5}>
                                <Controller
                                    name={`categories.${categoryIndex}.features.${featureIndex}.description`}
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField
                                            label={`Description #${featureIndex + 1}`}
                                            placeholder='e.g. Smooth, error-free and tamper-proof draw process.'
                                            fullWidth
                                            multiline
                                            minRows={2}
                                            {...field}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={2}>
                                <IconButton
                                    color='error'
                                    size='small'
                                    title='Remove Feature'
                                    onClick={() => removeFeature(featureIndex)}
                                    sx={{ mt: 1 }}
                                >
                                    ✕
                                </IconButton>
                            </Grid>
                        </Grid>

                        {featureIndex < featureFields.length - 1 && <Divider sx={{ mt: 2 }} />}
                    </Box>
                ))}
            </Grid>
        </>
    )
}