import { NoSsr, Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { t } from "i18next";
import FooterLogoLockup from "./FooterLogoLockup";

const FooterBottom = () => {
  const copyright = t("© 2026 CenterPTY.com. All rights reserved.");

  return (
    <NoSsr>
      <Box sx={{ backgroundColor: "background.secondary", width: "100%" }}>
        {/* MOBILE */}
        <Stack
          gap="12px"
          alignItems="center"
          sx={{
            display: { xs: "flex", md: "none" },
            py: "20px",
            px: "16px",
          }}
        >
          <FooterLogoLockup compact />
          <Typography
            sx={{
              fontSize: "12px",
              fontWeight: 400,
              color: "neutral.1050",
              lineHeight: 1.2,
              letterSpacing: "-0.36px",
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {copyright}
          </Typography>
        </Stack>

        {/* DESKTOP */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            maxWidth: "1312px",
            mx: "auto",
            px: "24px",
            "@media (min-width:1360px)": { px: 0 },
            py: "20px",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "neutral.1050",
              lineHeight: 1.3,
              whiteSpace: "nowrap",
              textAlign: "center",
            }}
          >
            {copyright}
          </Typography>
        </Box>
      </Box>
    </NoSsr>
  );
};

FooterBottom.propTypes = {};

export default FooterBottom;
