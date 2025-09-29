import React from 'react';
import { Box, Typography } from '@mui/material';

export default function Footer(){
  return (
    <Box component="footer" className="footer">
      <Typography variant="body2">© {new Date().getFullYear()} Srevin K Shaji — All rights reserved</Typography>
    </Box>
  );
}