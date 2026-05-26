'use client'

import { useEffect } from 'react'
import { Grid, Paper, Button, Box, CircularProgress, Typography, TextField } from '@mui/material'
import { useForm, Controller } from 'react-hook-form'
import toast from 'react-hot-toast'
import { useFetchPrivacySetting, useUpdatePrivacySetting } from 'src/service/SettingService'
import { PrivacyFormValues } from 'src/types/SettingsType'
import RichEditor from 'src/utils/RichEditor'


export default function PrivacyPage() {
    const { data, isLoading, refetch } = useFetchPrivacySetting()

    const { control, handleSubmit, reset } = useForm<PrivacyFormValues>({
  defaultValues: { 
    title: '',
    description: '' 
  }
})
    const { mutate, isPending } = useUpdatePrivacySetting({
        onSuccess: () => { toast.success('Terms of Service updated successfully'); refetch() },
        onError: () => { toast.error('Failed to update. Please try again.') }
    })

  useEffect(() => {
  if (!data) return
  reset({ 
    title: data.title || '',
    description: data.description || '' 
  })
}, [data, reset])

const onSubmit = (values: PrivacyFormValues) => {
  if (!data?._id) return
  mutate({ 
    id: data._id, 
    payload: { 
      title: values.title,
      description: values.description 
    } 
  })
}

    return (
        <Grid container spacing={4}>
            <Grid item xs={12}>
                <Typography sx={{ p: { xs: 2, md: 3 } }}>
                    {isLoading ? (
                        <Box display='flex' justifyContent='center' py={8}>
                            <CircularProgress />
                        </Box>
                    ) : (
                        <form onSubmit={handleSubmit(onSubmit)}>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
  <Controller
    name='title'
    control={control}
    rules={{ required: 'Title is required' }}
    render={({ field, fieldState }) => (
      <TextField
        {...field}
        fullWidth
        label='Title'
        placeholder='Enter page title'
        error={!!fieldState.error}
        helperText={fieldState.error?.message}
      />
    )}
  />
</Grid>

                                <Grid item xs={12}>
                                    <Controller
                                        name='description'
                                        control={control}
                                        rules={{ required: 'Description is required' }}
                                        render={({ field, fieldState }) => (
                                            <>
                                                <RichEditor
                                                    value={field.value}
                                                    onChange={field.onChange}
                                                    placeholder='Start typing your Terms of Service content here...'
                                                />
                                                {fieldState.error && (
                                                    <Typography variant='caption' color='error' mt={0.5} display='block'>
                                                        {fieldState.error.message}
                                                    </Typography>
                                                )}
                                            </>
                                        )}
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <Box display='flex' justifyContent='flex-end'>
                                        <Button
                                            type='submit'
                                            variant='contained'
                                            disabled={isPending}
                                            size='large'
                                            sx={{ minWidth: 160 }}
                                        >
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