import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const ComingSoon = () => {
    return (
        <Box
            sx={{
                minHeight: '100vh',
                backgroundColor: '#f5f5f5',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center',
                p: 2,
            }}
        >
            <Container maxWidth="sm">
                <Typography variant="h2" gutterBottom>
                    🚧 Coming Soon
                </Typography>
                <Typography variant="body1" color="textSecondary" mb={4}>
                    We're working hard to bring you something amazing. Stay tuned!
                </Typography>
            </Container>
        </Box>
    );
};

export default ComingSoon;
