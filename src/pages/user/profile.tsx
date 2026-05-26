import React, { useState } from 'react';
import {
    Avatar,
    Box,
    Container,
    Grid,
    Paper,
    TextField,
    Typography,
} from '@mui/material';
import { deepPurple } from '@mui/material/colors';
import { useAuth } from 'src/hooks/useAuth';

const AdminProfile: React.FC = () => {
    const auth = useAuth()
    const [formData, setFormData] = useState({
        name: auth?.user?.username ?? 'Not provided',
        email: auth?.user?.email ?? 'Not provided',
        phone: auth?.user?.phone ?? 'Not provided',
        role: auth?.user?.role ?? 'Not provided',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    // const handleSave = () => {
    //     // TODO: Call your API to save profile
    //     console.log('Profile saved:', formData);
    // };

    return (
        <Container maxWidth="sm" sx={{ mt: 5 }}>
            <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
                <Box textAlign="center" mb={3}>
                    <Avatar sx={{ bgcolor: deepPurple[500], width: 80, height: 80, mx: 'auto', mb: 1 }}>
                        {formData?.name.charAt(0)}
                    </Avatar>
                    <Typography variant="h5" fontWeight="bold">
                        {formData?.name}
                    </Typography>
                    <Typography variant="body1" color="text.secondary">
                        {formData.role}
                    </Typography>
                </Box>

                <Grid container spacing={2}>
                    <Grid item xs={12}>
                        <TextField
                            label="Full Name"
                            name="name"
                            fullWidth
                            value={formData.name}
                            onChange={handleChange}
                            disabled
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextField
                            label="Email"
                            name="email"
                            fullWidth
                            value={formData.email}
                            onChange={handleChange}
                            disabled
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextField
                            label="Phone Number"
                            name="phone"
                            fullWidth
                            value={formData.phone}
                            onChange={handleChange}
                            disabled
                        />
                    </Grid>

                    <Grid item xs={12}>
                        <TextField
                            label="Role"
                            name="role"
                            fullWidth
                            value={formData.role}
                            onChange={handleChange}
                            disabled
                        />
                    </Grid>
                </Grid>

                {/* <Box mt={4} textAlign="center">
                    <Button variant="contained" color="primary" onClick={handleSave}>
                        Save Changes
                    </Button>
                </Box> */}
            </Paper>
        </Container>
    );
};

export default AdminProfile;
