import React from 'react';
import { Container, Typography, Box } from '@mui/material';

export default function About(){
  return (
    <Container className="container">
      <Typography variant="h4" gutterBottom>About Me</Typography>
      <Typography paragraph>
        I am a Bachelor of Computer Applications graduate from Yuvakshetra Institute of Management Studies, currently developing my skills in the MERN stack.Dedicated and detail-oriented BCA graduate with strong knowledge in software development,
database management, and programming languages. Skilled in Python, Java, PHP and JavaScript
with hands-on exposure to AI, Machine Learning, Cyber Security, and Deep Learning. Seeking an
opportunity to contribute to organizational success while expanding technical expertise.

      </Typography>
      <Box>
        <Typography variant="h6">Education</Typography>
        <Typography>Yuvakshetra Institute of Management Studies — BCA</Typography>

        <Typography variant="h6" sx={{mt:2}}>Career Goals</Typography>
        <Typography>Build scalable web apps, learn system design, and contribute to open-source.</Typography>
      </Box>
    </Container>
  );
}
