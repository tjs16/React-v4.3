import { Box, Typography } from "@mui/material";

const sizes = {
  standard: {
    icon: { xs: 52, sm: 64 },
    wordmark: { xs: 24, sm: 30 },
    tagline: { xs: 9.5, sm: 12 },
  },
  compact: {
    icon: { xs: 40, sm: 48 },
    wordmark: { xs: 19, sm: 24 },
    tagline: { xs: 7.5, sm: 10 },
  },
};

const FooterLogoLockup = ({ compact = false, justify = "center" }) => {
  const s = compact ? sizes.compact : sizes.standard;
  return (
    <Box
      role="img"
      aria-label="Center PTY - The Store U Wish"
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: justify,
        gap: { xs: "12px", sm: "16px" },
        background: "transparent",
        maxWidth: "100%",
      }}
    >
      <Box
        component="img"
        src="/logo-icon.png"
        alt=""
        sx={{
          height: s.icon,
          width: "auto",
          display: "block",
          flexShrink: 0,
          background: "transparent",
        }}
      />
      <Box
        sx={{
          width: "2px",
          alignSelf: "stretch",
          my: "5px",
          backgroundColor: "#2b4c9b",
          flexShrink: 0,
        }}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: "3px",
          minWidth: 0,
        }}
      >
        <Typography
          sx={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: s.wordmark,
            fontWeight: 700,
            letterSpacing: "0.14em",
            lineHeight: 1.05,
            color: "#1b1b2f",
            whiteSpace: "nowrap",
          }}
        >
          CENTER
          <span style={{ color: "#5e97c5" }}>P</span>
          <span style={{ color: "#8630d6" }}>T</span>
          <span style={{ color: "#e0537e" }}>Y</span>
        </Typography>
        <Typography
          sx={{
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontSize: s.tagline,
            fontWeight: 700,
            letterSpacing: "0.34em",
            lineHeight: 1.2,
            color: "#1b1b2f",
            whiteSpace: "nowrap",
          }}
        >
          THE STORE U WISH
        </Typography>
      </Box>
    </Box>
  );
};

export default FooterLogoLockup;
