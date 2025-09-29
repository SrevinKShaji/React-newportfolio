import React from "react";
import { Box, Typography, Button } from "@mui/material";
import TypingHero from "../components/TypingHero";

export default function Home() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" }, // column on mobile, row on desktop
        alignItems: "center",
        justifyContent: "center",
        minHeight: "100vh",
        px: 20,
        gap: 30, // space between photo and text
      }}
    >
      {/* Profile Image */}
      <img
        src="/photo.jpg" // 👈 Save your photo in /public folder
        alt="Srevin K Shaji"
        style={{
          width: "250px",
          height: "250px",
          borderRadius: "50%", // circle photo
          objectFit: "cover",
          boxShadow: "0 6px 20px rgba(0,0,0,0.3)",
        }}
      />

      {/* Text Content */}
      <Box sx={{ textAlign: { xs: "center", md: "left" } }}>
        <Typography variant="h2" fontWeight="bold">
          
        </Typography>

        {/* Typing effect comes under your name */}
        <TypingHero />

        <Button
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: "#1976d2",
            "&:hover": { backgroundColor: "#1565c0" },
            "&:active": { backgroundColor: "#0d47a1" },
          }}
          href="/Srevin resume new.pdf" // 👈 update file path
          download
        >
          Download Resume
        </Button>
      </Box>
    </Box>
  );
}