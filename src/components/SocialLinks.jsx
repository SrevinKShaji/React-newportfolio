import React from 'react';
import { IconButton } from '@mui/material';
import GitHub from '@mui/icons-material/GitHub';
import LinkedIn from '@mui/icons-material/LinkedIn';
import Instagram from '@mui/icons-material/Instagram';

export default function SocialLinks(){
  return (
    <div style={{ display:'flex', gap:8 }}>
      <IconButton component="a" href="https://github.com/SrevinKShaji" target="_blank"><GitHub /></IconButton>
      <IconButton component="a" href="https://www.linkedin.com/in/srevin-k-shaji-626937318/" target="_blank"><LinkedIn /></IconButton>
      <IconButton component="a" href="https://www.instagram.com/_sre_vi_n_/" target="_blank"><Instagram /></IconButton>
    </div>
  );
}

