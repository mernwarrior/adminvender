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
    Box,
    Switch,
    FormControlLabel
} from '@mui/material'
import { useForm, Controller, useFieldArray } from 'react-hook-form'
import toast from 'react-hot-toast'

import CustomTextField from 'src/@core/components/mui/text-field'
import { useFetchPricingSetting, useUpdatePricingSetting } from 'src/service/SettingService'
import { PricingFormValues } from 'src/types/SettingsType'
// import { useFetchPricingSetting, useUpdatePricingSetting } from 'src/service/PricingService'
// import { PricingFormValues } from 'src/types/PricingType'

// ─── Component ────────────────────────────────────────────────────────────────

export default function HomePricing() {
    const [activePlan, setActivePlan] = useState<number>(0)

    const { data, isLoading, refetch } = useFetchPricingSetting()

    const { control, handleSubmit, reset, watch } = useForm<PricingFormValues>({
        defaultValues: {
            heroHeading: '',
            heroSubheading: '',
            plans: []
        }
    })

    const {
        fields: planFields,
        append: appendPlan,
        remove: removePlan
    } = useFieldArray({
        control,
        name: 'plans'
    })

    const { mutate, isPending } = useUpdatePricingSetting({
        onSuccess: () => {
            toast.success('Pricing updated successfully')
            refetch()
        },
        onError: () => {
            toast.error('Failed to update pricing')
        }
    })

    // ── Populate form when data loads ─────────────────────────────────────────
    useEffect(() => {
        if (!data) return

        reset({
            heroHeading: data.hero?.heading || '',
            heroSubheading: data.hero?.subheading || '',
            plans:
                data.plans?.map(plan => ({
                    name: plan.name || '',
                    tagline: plan.tagline || '',
                    badge: plan.badge || '',
                    price: plan.price ?? 0,
                    currency: plan.currency || '£',
                    billingCycle: plan.billingCycle || 'month',
                    isPopular: plan.isPopular || false,
                    buttonText: plan.buttonText || 'Get Started',
                    sortOrder: plan.sortOrder ?? 1,
                    features: plan.features?.map(f => ({ value: f })) || []
                })) || []
        })
    }, [data, reset])

    // ── Submit ────────────────────────────────────────────────────────────────
    const onSubmit = (values: PricingFormValues) => {
        if (!data?._id) return

        const payload = {
            hero: {
                heading: values.heroHeading,
                subheading: values.heroSubheading
            },
            plans: values.plans.map(plan => ({
                name: plan.name,
                tagline: plan.tagline,
                badge: plan.badge,
                price: Number(plan.price),
                currency: plan.currency,
                billingCycle: plan.billingCycle,
                isPopular: plan.isPopular,
                buttonText: plan.buttonText,
                sortOrder: Number(plan.sortOrder),
                features: plan.features.map(f => f.value).filter(Boolean)
            }))
        }

        mutate({ id: data._id, payload })
    }

    const watchedPlans = watch('plans')

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <Grid container spacing={4}>

            {/* ── Sidebar ── */}
            <Grid item xs={12} md={3}>
                <Paper sx={{ p: 2 }}>
                    <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1, px: 1 }}>
                        Plans
                    </Typography>

                    {planFields.map((field, index) => (
                        <Button
                            key={field.id}
                            fullWidth
                            sx={{ mb: 1, justifyContent: 'flex-start' }}
                            variant={activePlan === index ? 'contained' : 'text'}
                            onClick={() => setActivePlan(index)}
                        >
                            {watchedPlans?.[index]?.name || `Plan ${index + 1}`}
                        </Button>
                    ))}

                    <Button
                        fullWidth
                        size='small'
                        variant='outlined'
                        sx={{ mt: 1 }}
                        onClick={() => {
                            appendPlan({
                                name: '',
                                tagline: '',
                                badge: '',
                                price: 0,
                                currency: '£',
                                billingCycle: 'month',
                                isPopular: false,
                                buttonText: 'Get Started',
                                sortOrder: planFields.length + 1,
                                features: []
                            })
                            setActivePlan(planFields.length)
                        }}
                    >
                        + Add Plan
                    </Button>
                </Paper>
            </Grid>

            {/* ── Main Form ── */}
            <Grid item xs={12} md={9}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant='h6' mb={2}>
                        Pricing Settings
                    </Typography>

                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={2}>

                                {/* ── Hero Section ── */}
                                <Grid item xs={12}>
                                    <Typography variant='subtitle1' fontWeight={600} mb={1}>
                                        Hero Section
                                    </Typography>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='heroHeading'
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                label='Hero Heading'
                                                placeholder='e.g. THE SMARTEST WAY TO HOST RAFFLES'
                                                fullWidth
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <Controller
                                        name='heroSubheading'
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                label='Hero Subheading'
                                                placeholder='e.g. Trusted by creators, communities & businesses worldwide'
                                                fullWidth
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Divider sx={{ my: 1 }} />
                                </Grid>

                                {/* ── Plan Editor ── */}
                                {planFields.length === 0 && (
                                    <Grid item xs={12}>
                                        <Typography
                                            variant='body2'
                                            color='text.disabled'
                                            sx={{ py: 4, textAlign: 'center' }}
                                        >
                                            No plans yet. Click "+ Add Plan" to get started.
                                        </Typography>
                                    </Grid>
                                )}

                                {planFields.length > 0 && planFields[activePlan] && (
                                    <PlanEditor
                                        key={planFields[activePlan].id}
                                        planIndex={activePlan}
                                        control={control}
                                        onRemovePlan={() => {
                                            removePlan(activePlan)
                                            setActivePlan(Math.max(0, activePlan - 1))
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

// ─── Plan Editor Sub-component ────────────────────────────────────────────────

function PlanEditor({
    planIndex,
    control,
    onRemovePlan
}: {
    planIndex: number
    control: any
    onRemovePlan: () => void
}) {
    const {
        fields: featureFields,
        append: appendFeature,
        remove: removeFeature
    } = useFieldArray({
        control,
        name: `plans.${planIndex}.features`
    })

    return (
        <>
            {/* Header */}
            <Grid item xs={12}>
                <Box display='flex' alignItems='center' justifyContent='space-between' mb={1}>
                    <Typography variant='subtitle1' fontWeight={600}>
                        Plan Details
                    </Typography>
                    <Button size='small' color='error' variant='outlined' onClick={onRemovePlan}>
                        Remove Plan
                    </Button>
                </Box>
            </Grid>

            {/* Row 1 — Name & Tagline */}
            <Grid item xs={12} sm={6}>
                <Controller
                    name={`plans.${planIndex}.name`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Plan Name'
                            placeholder='e.g. Starter'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            <Grid item xs={12} sm={6}>
                <Controller
                    name={`plans.${planIndex}.tagline`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Tagline'
                            placeholder='e.g. Most Popular'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            {/* Row 2 — Badge & Button Text */}
            <Grid item xs={12} sm={6}>
                <Controller
                    name={`plans.${planIndex}.badge`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Badge'
                            placeholder='e.g. MOST POPULAR'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            <Grid item xs={12} sm={6}>
                <Controller
                    name={`plans.${planIndex}.buttonText`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Button Text'
                            placeholder='e.g. Get Started'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            {/* Row 3 — Price, Currency, Billing Cycle, Sort Order */}
            <Grid item xs={12} sm={3}>
                <Controller
                    name={`plans.${planIndex}.price`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Price'
                            placeholder='e.g. 8'
                            type='number'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            <Grid item xs={12} sm={3}>
                <Controller
                    name={`plans.${planIndex}.currency`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Currency'
                            placeholder='e.g. £'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            <Grid item xs={12} sm={3}>
                <Controller
                    name={`plans.${planIndex}.billingCycle`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Billing Cycle'
                            placeholder='e.g. month'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            <Grid item xs={12} sm={3}>
                <Controller
                    name={`plans.${planIndex}.sortOrder`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Sort Order'
                            placeholder='e.g. 1'
                            type='number'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            {/* Row 4 — Is Popular toggle */}
            <Grid item xs={12}>
                <Controller
                    name={`plans.${planIndex}.isPopular`}
                    control={control}
                    render={({ field }) => (
                        <FormControlLabel
                            label='Mark as Popular'
                            control={
                                <Switch
                                    checked={field.value}
                                    onChange={e => field.onChange(e.target.checked)}
                                />
                            }
                        />
                    )}
                />
            </Grid>

            {/* Features */}
            <Grid item xs={12}>
                <Box display='flex' alignItems='center' justifyContent='space-between' mb={1}>
                    <Typography variant='subtitle2' color='text.secondary'>
                        Plan Features
                    </Typography>
                    <Button
                        size='small'
                        variant='outlined'
                        onClick={() => appendFeature({ value: '' })}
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
                        <Grid container spacing={2} alignItems='center'>
                            <Grid item xs>
                                <Controller
                                    name={`plans.${planIndex}.features.${featureIndex}.value`}
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField
                                            label={`Feature #${featureIndex + 1}`}
                                            placeholder='e.g. Unlimited tickets'
                                            fullWidth
                                            {...field}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item>
                                <IconButton
                                    color='error'
                                    size='small'
                                    title='Remove Feature'
                                    onClick={() => removeFeature(featureIndex)}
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