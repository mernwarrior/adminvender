import React, { useEffect } from 'react'
import {
    Paper,
    Box,
    Typography,
    Divider,
    CircularProgress,
    Button,
    TextField,
    MenuItem,
    InputLabel
} from '@mui/material';
import { useRouter } from 'next/router';
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { useAddbanner } from "src/service/bannerService";
import { AddBannerpayload } from "src/types/bannerTypes";
import toast from 'react-hot-toast';

const validationSchema = Yup.object({
    type: Yup.string().required('Type is required'),
    sortOrder: Yup.number()
        .required('Sort order is required')
        .min(1, 'Must be at least 1'),
    position: Yup.string().required('Position is required'),
    image: Yup.mixed().required('Image is required'),
})

export default function Addbanner() {
    const router = useRouter();
    const onError = (err: any) => {
        const message = err?.response?.data?.message ?? 'Banner addition failed. Please try again.';
        toast.error(message);
    }
    const onSuccess = () => {
        toast.success('Banner added successfully.')
        router.back();
    };
    const handdeSubmit = (values: AddBannerpayload) => {
        const formData = new FormData();
        formData.append('type', values.type);
        formData.append('sortOrder', values.sortOrder.toString());
        formData.append('position', values?.position);
        if (values.image) {
            formData.append('image', values.image);
        }
        mutate(formData)
    };
    const initialValues = {
        type: 'mainbanner',
        sortOrder: 1,
        position: 'left',
        image: null,
    };

    const { mutate, isPending } = useAddbanner({ onError, onSuccess })
    const formik = useFormik<AddBannerpayload>({
        initialValues,
        validationSchema,
        onSubmit: handdeSubmit,
    });
    useEffect(() => {
        console.log('Form values changed:');
    }, [formik.values]);

    return (
        <Paper elevation={3} sx={{ p: 4 }}>
            <Box mb={2}>
                <Typography variant='h5'>Add banner</Typography>
                <Divider sx={{ my: 2 }} />
            </Box>
            <Box mb={2} display='flex' alignItems='center' gap={2} justifyContent='end' marginTop={5}>
                <Button variant='outlined' color='primary' onClick={() => router.back()}>
                    Back to list
                </Button>
            </Box>
            <Box
                component="form"
                onSubmit={formik.handleSubmit}
                sx={{ width: '100%', mx: 'auto', display: 'flex', flexDirection: 'column', gap: 4, marginTop: 5 }}
            >
                <TextField
                    select
                    name="type"
                    label="Type"
                    value={formik.values.type}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.type && Boolean(formik.errors.type)}
                    helperText={formik.touched.type && formik.errors.type}
                    fullWidth
                >
                    <MenuItem value="mainbanner">Main banner</MenuItem>
                    <MenuItem value="minibanner">Mini banner</MenuItem>
                </TextField>
                <TextField
                    name="sortOrder"
                    label="Sort Order"
                    type="number"
                    value={formik.values.sortOrder}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    error={formik.touched.sortOrder && Boolean(formik.errors.sortOrder)}
                    helperText={formik.touched.sortOrder && formik.errors.sortOrder}
                    fullWidth
                />
                {formik.values?.type == 'minibanner' && (
                    <TextField
                        select
                        name="position"
                        label="Position"
                        value={formik.values.position}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                        error={formik.touched.position && Boolean(formik.errors.position)}
                        helperText={formik.touched.position && formik.errors.position}
                        fullWidth
                    >
                        <MenuItem value="left">Left</MenuItem>
                        <MenuItem value="right">Right</MenuItem>
                    </TextField>

                )}

                <InputLabel htmlFor="image">Image Upload</InputLabel>
                <input
                    id="image"
                    name="image"
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                        const file = event.currentTarget.files?.[0] ?? null;
                        formik.setFieldValue('image', file);
                    }}
                />
                {formik.touched.image && formik.errors.image && (
                    <Typography color="error" variant="body2">
                        {formik.errors.image as string}
                    </Typography>
                )}
                {formik?.values?.image && (
                    <Box mt={2}>
                        <Typography variant="body2">Preview:</Typography>
                        <img
                            src={URL.createObjectURL(formik?.values?.image)}
                            alt="Preview"
                            style={{ maxWidth: '100%', maxHeight: 200, borderRadius: 8 }}
                        />
                    </Box>
                )}
                <Button type="submit" variant="contained" color="primary" sx={{ maxWidth: 300 }}>
                    {isPending ? <CircularProgress size={20} /> : "Submit"}
                </Button>
            </Box>
        </Paper>
    )
}
