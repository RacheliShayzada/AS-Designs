// src/components/Hero/Hero.tsx
import { Box, Typography, Button, Container, Stack } from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  const bgRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <Box
      ref={bgRef}
      sx={{
        position: "relative",
        width: "100%",
        height: "100vh",
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        // כהה יותר – שילוב חום/זהב יוקרתי
        background: "linear-gradient(140deg, #2A1F12 0%, #8B6914 60%, #B89040 100%)",
      }}
    >
      {/* Moving background shapes (slightly darker tones) */}
      <Box
        sx={{
          position: "absolute",
          top: `calc(50% + ${mousePos.y}px)`,
          left: `calc(50% + ${mousePos.x}px)`,
          width: 300,
          height: 300,
          borderRadius: "50%",
          background: "rgba(255, 255, 255, 0.05)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />
      <Box
        sx={{
          position: "absolute",
          top: `calc(30% + ${mousePos.y / 2}px)`,
          left: `calc(70% + ${mousePos.x / 2}px)`,
          width: 200,
          height: 200,
          borderRadius: "20%",
          background: "rgba(255, 255, 255, 0.03)",
          transform: "translate(-50%, -50%)",
          pointerEvents: "none",
        }}
      />

      {/* Hero content */}
      <Container maxWidth="lg" sx={{ position: "relative", zIndex: 1, py: { xs: 8, md: 0 } }}>
        <Stack spacing={3} maxWidth={680}>
          <Typography
            variant="overline"
            sx={{
              color: "rgba(255,255,255,0.65)",
              letterSpacing: 4,
              fontSize: "0.8rem",
            }}
          >
            עיצוב ואיכות ללא פשרות
          </Typography>

          <Typography
            variant="h1"
            sx={{
              color: "white",
              fontSize: { xs: "2.6rem", sm: "3.4rem", md: "4.2rem" },
              lineHeight: 1.15,
            }}
          >
            ריהוט שמספר
            <br />
            את הסיפור שלך
          </Typography>

          <Typography
            variant="h6"
            component="p"
            sx={{
              color: "rgba(255,255,255,0.82)",
              fontWeight: 400,
              maxWidth: 500,
              lineHeight: 1.7,
            }}
          >
            ספות, כורסאות ורהיטי נוי בהתאמה אישית מלאה – מחומרים משובחים, בידי אומנים מנוסים.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} pt={1}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/gallery")}
              sx={{
                bgcolor: "white",
                color: "secondary.dark",
                "&:hover": { bgcolor: "#f0e6d0" },
              }}
            >
              לגלריית המוצרים
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/contact")}
              sx={{
                borderColor: "rgba(255,255,255,0.7)",
                color: "white",
                "&:hover": {
                  borderColor: "white",
                  bgcolor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              קבע פגישת ייעוץ חינם
            </Button>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Hero;