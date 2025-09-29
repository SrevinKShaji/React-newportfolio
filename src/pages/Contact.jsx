import React from "react";
import { Box, TextField, Button, Typography } from "@mui/material";

export default function Contact() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        px: 50,
        backgroundColor: "background.default",
        color: "text.primary",
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", sm: "100%", md: "80%" }, // responsive width
          p: 4,
          borderRadius: 2,
          boxShadow: 3,
          backgroundColor: "background.paper",
        }}
      >
        <Typography variant="h4" fontWeight="bold" gutterBottom textAlign="center">
          Contact Me
        </Typography>

        <TextField
          fullWidth
          label="Name"
          variant="outlined"
          margin="normal"
        />
        <TextField
          fullWidth
          label="Email"
          type="email"
          variant="outlined"
          margin="normal"
        />
        <TextField
          fullWidth
          label="Message"
          variant="outlined"
          margin="normal"
          multiline
          rows={4}
        />

        <Button
          fullWidth
          variant="contained"
          sx={{
            mt: 3,
            backgroundColor: "#1976d2",
            "&:hover": { backgroundColor: "#1565c0" },
          }}
        >
          Send
        </Button>
      </Box>
    </Box>
  );
}