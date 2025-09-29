
// src/components/Header.jsx
import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Switch from "@mui/material/Switch";
import { Link } from "react-router-dom";

export default function Header({ darkMode, setDarkMode }) {
  return (
    <AppBar position="fixed" color="default" sx={{ bgcolor: darkMode ? "#121212" : "#ffffff" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Left side - logo / name */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            textDecoration: "none",
            color: darkMode ? "#fff" : "#000",
            fontWeight: "bold",
          }}
        >
          Srevin K Shaji
        </Typography>

        {/* Right side - nav links + dark mode toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
          <Typography component={Link} to="/about" sx={{ textDecoration: "none", color: darkMode ? "#fff" : "#000" }}>
            About
          </Typography>
          <Typography component={Link} to="/projects" sx={{ textDecoration: "none", color: darkMode ? "#fff" : "#000" }}>
            Projects
          </Typography>
          <Typography component={Link} to="/contact" sx={{ textDecoration: "none", color: darkMode ? "#fff" : "#000" }}>
            Contact
          </Typography>

          {/* Dark mode toggle */}
          <IconButton>
            <Switch checked={darkMode} onChange={() => setDarkMode(!darkMode)} />
          </IconButton>
        </div>
      </Toolbar>
    </AppBar>
  );
}