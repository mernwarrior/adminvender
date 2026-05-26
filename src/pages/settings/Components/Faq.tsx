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
import { useFetchFaqSetting, useUpdateFaqSetting } from 'src/service/SettingService'

// ─── Types ────────────────────────────────────────────────────────────────────

type FaqItem = {
    question: string
    answer: string
}

type FaqSection = {
    title: string
    faqs: FaqItem[]
}

type FormValues = {
    pageHeading: string
    sections: FaqSection[]
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function HomeFaq() {
    const [activeSection, setActiveSection] = useState<number>(0)

    const { data, isLoading, refetch } = useFetchFaqSetting()

    const { control, handleSubmit, reset, watch } = useForm<FormValues>({
        defaultValues: {
            pageHeading: '',
            sections: []
        }
    })

    const { fields: sectionFields, append: appendSection, remove: removeSection } = useFieldArray({
        control,
        name: 'sections'
    })

    const { mutate, isPending } = useUpdateFaqSetting({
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
            sections:
                data.sections?.map((section: FaqSection) => ({
                    title: section.title || '',
                    faqs:
                        section.faqs?.map((faq: FaqItem) => ({
                            question: faq.question || '',
                            answer: faq.answer || ''
                        })) || []
                })) || []
        })
    }, [data, reset])

    const onSubmit = (values: FormValues) => {
        if (!data?._id) return

        const payload = {
            pageHeading: values.pageHeading,
            sections: values.sections.map(section => ({
                title: section.title,
                faqs: section.faqs.map(faq => ({
                    question: faq.question,
                    answer: faq.answer
                }))
            }))
        }

        mutate({ id: data._id, payload })
    }

    const watchedSections = watch('sections')

    // ─── Render ───────────────────────────────────────────────────────────────

    return (
        <Grid container spacing={4}>

            {/* ── Sidebar ── */}
            <Grid item xs={12} md={3}>
                <Paper sx={{ p: 2 }}>
                    <Typography variant='subtitle2' color='text.secondary' sx={{ mb: 1, px: 1 }}>
                        Sections
                    </Typography>

                    {sectionFields.map((field, index) => (
                        <Button
                            key={field.id}
                            fullWidth
                            sx={{ mb: 1, justifyContent: 'flex-start' }}
                            variant={activeSection === index ? 'contained' : 'text'}
                            onClick={() => setActiveSection(index)}
                        >
                            {watchedSections?.[index]?.title || `Section ${index + 1}`}
                        </Button>
                    ))}

                    <Button
                        fullWidth
                        size='small'
                        variant='outlined'
                        sx={{ mt: 1 }}
                        onClick={() => {
                            appendSection({ title: '', faqs: [] })
                            setActiveSection(sectionFields.length)
                        }}
                    >
                        + Add Section
                    </Button>
                </Paper>
            </Grid>

            {/* ── Main Form ── */}
            <Grid item xs={12} md={9}>
                <Paper sx={{ p: 3 }}>
                    <Typography variant='h6' mb={2}>
                        FAQ Settings
                    </Typography>

                    {isLoading ? (
                        <CircularProgress />
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={2}>

                                {/* ── Page Heading ── */}
                                <Grid item xs={12}>
                                    <Controller
                                        name='pageHeading'
                                        control={control}
                                        render={({ field }) => (
                                            <CustomTextField
                                                label='Page Heading'
                                                placeholder='e.g. HELP AND FAQS'
                                                fullWidth
                                                {...field}
                                            />
                                        )}
                                    />
                                </Grid>

                                {/* ── Active Section Editor ── */}
                                {sectionFields.length === 0 && (
                                    <Grid item xs={12}>
                                        <Typography
                                            variant='body2'
                                            color='text.disabled'
                                            sx={{ py: 4, textAlign: 'center' }}
                                        >
                                            No sections yet. Click "+ Add Section" to get started.
                                        </Typography>
                                    </Grid>
                                )}

                                {sectionFields.length > 0 && sectionFields[activeSection] && (
                                    <SectionEditor
                                        key={sectionFields[activeSection].id}
                                        sectionIndex={activeSection}
                                        control={control}
                                        onRemoveSection={() => {
                                            removeSection(activeSection)
                                            setActiveSection(Math.max(0, activeSection - 1))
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

// ─── Section Editor Sub-component ─────────────────────────────────────────────

function SectionEditor({
    sectionIndex,
    control,
    onRemoveSection
}: {
    sectionIndex: number
    control: any
    onRemoveSection: () => void
}) {
    const { fields: faqFields, append: appendFaq, remove: removeFaq } = useFieldArray({
        control,
        name: `sections.${sectionIndex}.faqs`
    })

    return (
        <>
            {/* Section Title + Remove */}
            <Grid item xs={12}>
                <Box display='flex' alignItems='center' justifyContent='space-between' mb={1}>
                    <Typography variant='subtitle1' fontWeight={600}>
                        Section Details
                    </Typography>
                    <Button size='small' color='error' variant='outlined' onClick={onRemoveSection}>
                        Remove Section
                    </Button>
                </Box>
            </Grid>

            <Grid item xs={12} sm={6}>
                <Controller
                    name={`sections.${sectionIndex}.title`}
                    control={control}
                    render={({ field }) => (
                        <CustomTextField
                            label='Section Title'
                            placeholder='e.g. FAQ for Hosts'
                            fullWidth
                            {...field}
                        />
                    )}
                />
            </Grid>

            {/* FAQs */}
            <Grid item xs={12}>
                <Box display='flex' alignItems='center' justifyContent='space-between' mb={1}>
                    <Typography variant='subtitle2' color='text.secondary'>
                        FAQ Items
                    </Typography>
                    <Button
                        size='small'
                        variant='outlined'
                        onClick={() => appendFaq({ question: '', answer: '' })}
                    >
                        + Add FAQ
                    </Button>
                </Box>

                {faqFields.length === 0 && (
                    <Typography
                        variant='body2'
                        color='text.disabled'
                        sx={{ py: 2, textAlign: 'center' }}
                    >
                        No FAQs yet. Click "+ Add FAQ" to add one.
                    </Typography>
                )}

                {faqFields.map((faqField, faqIndex) => (
                    <Box key={faqField.id} sx={{ mb: 2 }}>
                        <Grid container spacing={2} alignItems='flex-start'>
                            <Grid item xs={12} sm={5}>
                                <Controller
                                    name={`sections.${sectionIndex}.faqs.${faqIndex}.question`}
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField
                                            label={`Question #${faqIndex + 1}`}
                                            placeholder='e.g. Do I need a license?'
                                            fullWidth
                                            multiline
                                            minRows={2}
                                            {...field}
                                        />
                                    )}
                                />
                            </Grid>

                            <Grid item xs={12} sm={5}>
                                <Controller
                                    name={`sections.${sectionIndex}.faqs.${faqIndex}.answer`}
                                    control={control}
                                    render={({ field }) => (
                                        <CustomTextField
                                            label={`Answer #${faqIndex + 1}`}
                                            placeholder='e.g. No, our platform handles...'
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
                                    title='Remove FAQ'
                                    onClick={() => removeFaq(faqIndex)}
                                    sx={{ mt: 1 }}
                                >
                                    ✕
                                </IconButton>
                            </Grid>
                        </Grid>

                        {faqIndex < faqFields.length - 1 && <Divider sx={{ mt: 2 }} />}
                    </Box>
                ))}
            </Grid>
        </>
    )
}