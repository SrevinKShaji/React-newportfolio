import React, { useState } from "react";
import { Container, Typography, Box, Button } from "@mui/material";
import projects from "../data/projects";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const [filter, setFilter] = useState("ALL");

  const filteredProjects =
    filter === "ALL"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        px: { xs: 20, md: 50 },
        py: 10,
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Typography variant="h4" fontWeight="bold" gutterBottom>
        Projects
      </Typography>

      {/* Filter Buttons */}
      <Box sx={{ mb: 4, display: "flex", gap: 2, flexWrap: "wrap" }}>
        {["ALL", "FULLSTACK", "FRONTEND"].map((cat) => (
          <Button
            key={cat}
            variant={filter === cat ? "contained" : "outlined"}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </Button>
        ))}
      </Box>

      {/* Project Grid */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "2fr", sm: "2fr 2fr", md: "2fr 2fr 2fr" },
          gap: 3,
          width: "100%",
        }}
      >
        {filteredProjects.map((project, i) => (
          <ProjectCard key={i} project={project} />
        ))}
      </Box>
    </Box>
  );
}