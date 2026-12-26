import { useState } from "react";
import { NoSsr, Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { t } from "i18next";
import CustomImageContainer from "../CustomImageContainer";
import RouteLink from "components/common/RouteLink";

const FooterBottom = ({ configData }) => {
  const [policyOpen, setPolicyOpen] = useState(false);

  const policyLinks = ({ mobile } = {}) => (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: mobile ? "center" : "flex-end",
        columnGap: mobile ? "20px" : "40px",
        rowGap: mobile ? "4px" : "8px",
        // Desktop: let the row shrink and wrap instead of running off screen.
        flexShrink: mobile ? 0 : 1,
        minWidth: 0,
      }}
    >
      {[
        {
          label: "Terms & Conditions",
          href: "/terms-and-conditions",
          show: true,
        },
        { label: "Privacy Policy", href: "/privacy-policy", show: true },
        {
          label: "Refund Policy",
          href: "/refund-policy",
          show: configData?.refund_policy !== 0,
        },
        {
          label: "Cancellation Policy",
          href: "/cancellation-policy",
          show: configData?.cancelation_policy !== 0,
        },
        {
          label: "Shipping Policy",
          href: "/shipping-policy",
          show: configData?.shipping_policy !== 0,
        },
      ].map(
        ({ label, href, show }) =>
          show && (
            <RouteLink key={href} href={href}>
              <Typography
                component="span"
                sx={{
                  fontSize: mobile ? "12px" : "14px",
                  fontWeight: mobile ? 600 : 400,
                  color: "neutral.1050",
                  lineHeight: 1.2,
                  letterSpacing: mobile ? "-0.24px" : 0,
                  whiteSpace: "nowrap",
                  cursor: "pointer",
                  "&:hover": { color: "primary.main" },
                }}
              >
                {t(label)}
              </Typography>
            </RouteLink>
          )
      )}
    </Box>
  );

  return (
    <NoSsr>
      <Box sx={{ backgroundColor: "background.secondary", width: "100%" }}>
        {/* ── MOBILE ── */}
        <Stack
          gap="20px"
          alignItems="center"
          sx={{
            display: { xs: "flex", md: "none" },
            py: "20px",
            px: "16px",
          }}
        >
          <Stack gap="12px" alignItems="center">
            <CustomImageContainer
              src="/logo.png"
              alt="Center PTY"
              width="auto"
              height="16px"
              objectfit="contain"
            />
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
              {configData?.footer_text}
            </Typography>
          </Stack>
          <Box onClick={() => setPolicyOpen(!policyOpen)} sx={{ cursor: "pointer", py: "4px" }}><Typography sx={{ fontSize: "14px", fontWeight: 600, color: "neutral.1050" }}>{t("Policies")}</Typography></Box>
        {policyOpen && policyLinks({ mobile: true })}
        </Stack>

        {/* ── DESKTOP ── */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            maxWidth: "1312px",
            mx: "auto",
            px: "24px",
            "@media (min-width:1360px)": { px: 0 },
            py: "20px",
            alignItems: "center",
            gap: "48px",
          }}
        >

          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 400,
              color: "neutral.1050",
              lineHeight: 1.3,
              whiteSpace: "nowrap",
              flex: 1,
            }}
          >
            {configData?.footer_text}
          </Typography>

          {policyLinks()}
        </Box>
      </Box>
    </NoSsr>
  );
};

FooterBottom.propTypes = {};

export default FooterBottom;
