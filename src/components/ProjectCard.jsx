import React from 'react';
import { Card, CardMedia, CardContent, Typography, Chip, CardActions, Button } from '@mui/material';

export default function ProjectCard({ project }){
  return (
    <Card>
      <CardMedia component="img" height="140" image={project.image} alt={project.title} />
      <CardContent>
        <Typography variant="h6">{project.title}</Typography>
        <div style={{ display:'flex', gap:8, marginTop:8, flexWrap:'wrap' }}>
          {project.stack.map(s => <Chip key={s} label={s} size="small" />)}
        </div>
      </CardContent>
      <CardActions>
        <Button size="small" href={project.repo} target="_blank">Repo</Button>
        <Button size="small" href={project.live} target="_blank">Live</Button>
      </CardActions>
    </Card>
  );
}
