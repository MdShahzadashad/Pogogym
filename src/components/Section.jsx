import React from 'react';
import { Box, Typography, Container, Button } from '@mui/material';

const Section = () => {
  return (
    <Box
      sx={{
        width: '100%',
        minHeight: '100vh',
        background: 'linear-gradient(to bottom, #000000, #1a1a1a)',
        display: 'flex',
        alignItems: 'center',
        color: 'white',
        py: 8,
      }}
    >
      <Container maxWidth="lg">
        <Typography
          variant="h2"
          component="h1"
          gutterBottom
          sx={{
            fontWeight: 'bold',
            background: 'linear-gradient(to right, #ffffff, #d3d3d3)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Transform Your Workout Anywhere
        </Typography>

        <Typography
          variant="h5"
          sx={{ color: '#e0e0e0', maxWidth: '700px', mb: 4 }}
        >
          Get over <strong>150+ gym-quality exercises</strong> with the ultra-slim and lightweight <strong>BODYGYM bar</strong>. No bulky machines. No excuses. Just results.
        </Typography>

        <Button
          variant="contained"
          color="primary"
          size="large"
          sx={{
            backgroundColor: '#ff1744',
            '&:hover': {
              backgroundColor: '#f01440',
            },
            fontWeight: 'bold',
            px: 4,
            py: 1.5,
            fontSize: '1.1rem',
          }}
        >
          Start Training Today
        </Button>
      </Container>
    </Box>
  );
};

export default Section;
