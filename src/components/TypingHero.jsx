import React from "react";
import { Typography } from "@mui/material";
import Typewriter from "typewriter-effect";

export default function TypingHero() {
  return (
    <>
      {/* Your name */}
      <Typography variant="h2" fontWeight="bold">
        Hi, I'm Srevin K Shaji
      </Typography>

      {/* Typing animation */}
      <Typography variant="h6" sx={{ mt: 2, color: "gray" }}>
        <Typewriter
          options={{
            strings: [
              "I build scalable web apps",
              "I love full-stack development",
              "I work with React, Node.js & MongoDB",
            ],
            autoStart: true,
            loop: true,
            delay: 50,
            deleteSpeed: 30,
          }}
        />
      </Typography>
    </>
  );
}