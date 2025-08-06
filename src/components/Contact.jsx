import * as React from 'react';
import { Container, Grid, TextField, Button, Typography, Box } from '@mui/material';
import PhoneIcon from '@mui/icons-material/Phone';
import EmailIcon from '@mui/icons-material/Email';

const Contact = () => {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here
    alert("Form Submitted");
  };

  return (
    <Container maxWidth="lg" sx={{ paddingY: 5 }}>
      <Typography variant="h4" align="center" gutterBottom>
        Contact Us
      </Typography>
      <Grid container spacing={4}>
        {/* Contact Info */}
        <Grid item xs={12} sm={6}>
          <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
            <Typography variant="h6" align="center" gutterBottom>
              Get in Touch
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
                <PhoneIcon sx={{ marginRight: 1 }} />
                <Typography variant="body1">+123-456-7890</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', marginBottom: 2 }}>
                <EmailIcon sx={{ marginRight: 1 }} />
                <Typography variant="body1">contact@yourcompany.com</Typography>
                  {/* <Typography variant="body1">2 Upper Lower nundirectional Road, Lativia, Wakanda</Typography> */}
              </Box>
             
            </Box>
          </Box>
        </Grid>

        {/* Contact Form */}
        <Grid item xs={12} sm={6}>
          <form onSubmit={handleSubmit}>
            <TextField
              label="Your Name"
              variant="outlined"
              fullWidth
              required
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="Your Email"
              type="email"
              variant="outlined"
              fullWidth
              required
              sx={{ marginBottom: 2 }}
            />
            <TextField
              label="Your Message"
              variant="outlined"
              fullWidth
              multiline
              rows={4}
              required
              sx={{ marginBottom: 2 }}
            />
            <Button variant="contained" color="primary" fullWidth type="submit">
              Send Message
            </Button>
          </form>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Contact;
