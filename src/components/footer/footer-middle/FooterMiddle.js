import { Typography } from "@mui/material";
import { Box, Stack } from "@mui/system";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import { useDispatch } from "react-redux";
import { setAllData } from "redux/slices/storeRegistrationData";
import RouteLink from "components/common/RouteLink";
import { Facebook, Instragram } from "./Icon";
import FooterLogoLockup from "../FooterLogoLockup";
import AppLinks from "./AppLinks";
import RouteLinks from "./RouteLinks";

const VerticalDivider = () => (
  <Box sx={{ width: "2px", alignSelf: "stretch", backgroundColor: "divider", flexShrink: 0 }} />
);

const HorizontalDivider = () => (
  <Box sx={{ width: "100%", height: "2px", backgroundColor: "divider" }} />
);


const findSocial = (configData, name) =>
  configData?.social_media?.find(
    (item) => item?.name?.toLowerCase() === name
  );

const BadgeStrip = ({ configData, t }) => {
  const facebook = findSocial(configData, "facebook");
  const instagram = findSocial(configData, "instagram");
  const items = [];
  if (facebook?.link)
    items.push({
      key: "facebook",
      label: t("Facebook"),
      href: facebook.link,
      icon: <Facebook />,
    });
  if (instagram?.link)
    items.push({
      key: "instagram",
      label: t("Instagram"),
      href: instagram.link,
      icon: <Instragram />,
    });
  items.push({
    key: "support",
    label: t("24/7 Support"),
    icon: <HeadsetMicIcon sx={{ fontSize: { xs: 20, md: 24 } }} />,
  });
  items.push({
    key: "delivery",
    label: t("Reliable Delivery"),
    icon: <LocalShippingIcon sx={{ fontSize: { xs: 20, md: 24 } }} />,
  });
  return (
    <Box
      sx={{
        display: "flex",
        backgroundColor: "rgba(255,255,255,0.65)",
        borderRadius: "999px",
        border: "1px solid",
        borderColor: "#cfe4f7",
        py: "10px",
        px: "4px",
        width: "100%",
      }}
    >
      {items.map((item, index) => {
        const inner = (
          <Stack
            gap="3px"
            alignItems="center"
            justifyContent="center"
            sx={{
              flex: 1,
              px: { xs: "2px", md: "4px" },
              width: "100%",
              minWidth: 0,
              ...(index > 0 && {
                borderLeft: "1px solid",
                borderColor: "#9db9d9",
              }),
            }}
          >
            <Box sx={{ color: "primary.main", display: "flex" }}>
              {item.icon}
            </Box>
            <Typography
              sx={{
                fontSize: { xs: "9px", md: "11px" },
                fontWeight: 700,
                color: "primary.main",
                textAlign: "center",
                lineHeight: 1.2,
                letterSpacing: "-0.25px",
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </Typography>
          </Stack>
        );
        return item.href ? (
          <Box key={item.key} sx={{ flex: 1, display: "flex" }}>
            <RouteLink href={item.href} external>
              {inner}
            </RouteLink>
          </Box>
        ) : (
          <Box key={item.key} sx={{ flex: 1, display: "flex" }}>
            {inner}
          </Box>
        );
      })}
    </Box>
  );
};

const CardLink = ({ label, href, onClick, external }) => (
  <RouteLink href={href} onClick={onClick} external={external}>
    <Typography
      component="span"
      sx={{
        fontSize: "13px",
        fontWeight: 700,
        color: "primary.main",
        lineHeight: 1.3,
        cursor: "pointer",
      }}
    >
      <Box
        component="span"
        sx={{ color: "primary.main", fontWeight: 700, mr: "6px" }}
      >
        {"\u203a"}
      </Box>
      {label}
    </Typography>
  </RouteLink>
);

const formatPhoneDisplay = (phone) => {
  if (!phone) return phone;
  const digits = String(phone).replace(/\D/g, "");
  if (digits.length === 11 && digits.startsWith("507")) {
    return `+507 ${digits.slice(3, 7)}-${digits.slice(7)}`;
  }
  return String(phone).trim();
};

const FooterMiddle = ({ configData, landingPageData }) => {
  const { t } = useTranslation();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const dispatch = useDispatch();
  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  const appLinkData = {
    app_store_link:
      landingPageData?.user_app_download_section?.download_user_app_links?.apple_store_url,
    play_store_link:
      landingPageData?.user_app_download_section?.download_user_app_links?.playstore_url,
    app_status:
      landingPageData?.user_app_download_section?.download_user_app_links?.apple_store_url_status,
    play_status:
      landingPageData?.user_app_download_section?.download_user_app_links?.playstore_url_status,
  };

  const emailHref = `mailto:${configData?.email}`;
  const emailLabel = `${t("Email Us")}: ${configData?.email ?? ""}`;
  const whatsappHref = `https://wa.me/${configData?.phone?.replace(
    /\D/g,
    ""
  )}`;
  const whatsappLabel = `${t("Contact Us on WhatsApp")}: ${formatPhoneDisplay(
    configData?.phone
  )}`;

  return (
    <Box sx={{ width: "100%", maxWidth: "1312px", mx: "auto", px: 0 }}>
      {/* ── MOBILE LAYOUT ── */}
      <Stack
        gap="16px"
        sx={{
          display: { xs: "flex", md: "none" },
          alignItems: "center",
        }}
      >
        {/* Branded card: logo, one quick-links list, social strip */}
        <Box
          sx={{
            width: "100%",
            borderRadius: "18px",
            border: "1px solid",
            borderColor: "#cfe4f7",
            background:
              "linear-gradient(135deg, #e8f3fd 0%, #f7fbff 55%, #e3f0fc 100%)",
            p: "18px 14px 12px",
            display: "flex",
            flexDirection: "column",
            gap: "13px",
          }}
        >
          <FooterLogoLockup />

          <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <Box
              sx={{ flex: 1, height: "1px", backgroundColor: "#9db9d9" }}
            />
            <Typography
              sx={{
                fontSize: "16px",
                fontWeight: 700,
                color: "primary.main",
                whiteSpace: "nowrap",
              }}
            >
              {t("Quick Links")}
            </Typography>
            <Box
              sx={{ flex: 1, height: "1px", backgroundColor: "#9db9d9" }}
            />
          </Box>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "8px 14px",
              px: "6px",
            }}
          >
            <CardLink
              label={t("Terms & Conditions")}
              href="/terms-and-conditions"
            />
            {configData?.cancelation_policy !== 0 && (
              <CardLink
                label={t("Cancellation Policy")}
                href="/cancellation-policy"
              />
            )}
            <CardLink label={t("Privacy Policy")} href="/privacy-policy" />
            {configData?.shipping_policy !== 0 && (
              <CardLink
                label={t("Shipping Policy")}
                href="/shipping-policy"
              />
            )}
            {configData?.refund_policy !== 0 && (
              <CardLink label={t("Refund Policy")} href="/refund-policy" />
            )}
            <CardLink label={t("Contact Us")} href="/help-and-support" />
            <CardLink label={t("About Us")} href="/about-us" />
            {!isLoggedIn && (
              <CardLink label={t("Track Order")} href="/track-order" />
            )}
            {configData?.toggle_store_registration && (
              <CardLink
                label={t("Become a Vendor Owner")}
                href={{
                  pathname: "/store-registration",
                  query: { active: "active" },
                }}
                onClick={() => dispatch(setAllData(null))}
              />
            )}
            {configData?.toggle_dm_registration && (
              <CardLink
                label={t("Become a Delivery Man")}
                href="/deliveryman-registration"
              />
            )}
            <CardLink label={emailLabel} href={emailHref} />
            <CardLink label={whatsappLabel} href={whatsappHref} external />
          </Box>

          <Box sx={{ height: "1px", backgroundColor: "#9db9d9" }} />

          <BadgeStrip configData={configData} t={t} />
        </Box>

        <Stack gap="8px" alignItems="center" sx={{ width: "100%" }}>
          <Typography
            sx={{
              fontSize: "14px",
              fontWeight: 600,
              color: "neutral.500",
              letterSpacing: "-0.42px",
              lineHeight: 1.2,
            }}
          >
            {t("Available on")}
          </Typography>
          <AppLinks landingPageData={appLinkData} />
        </Stack>

        <Typography
          sx={{
            fontSize: "14px",
            fontWeight: 400,
            color: "neutral.500",
            lineHeight: 1.3,
            textAlign: "center",
          }}
        >
          {landingPageData?.footer_section?.fixed_footer_description}
        </Typography>
      </Stack>

        {/* ── DESKTOP LAYOUT ── */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "row",
          alignItems: "center",
          gap: "48px",
        }}
      >
        {/* Column 1: Brand + App */}
        <Stack gap="20px" sx={{ width: { md: "240px", lg: "320px" }, flexShrink: 0 }}>
          <Stack gap="16px">
            <FooterLogoLockup compact justify="flex-start" />
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 400,
                color: "neutral.500",
                lineHeight: 1.3,
                letterSpacing: 0,
              }}
            >
              {landingPageData?.footer_section?.fixed_footer_description}
            </Typography>
          </Stack>
          <Stack gap="8px">
            <Typography
              sx={{
                fontSize: "14px",
                fontWeight: 600,
                color: "neutral.500",
                letterSpacing: "-0.42px",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
              }}
            >
              {t("Available on")}
            </Typography>
            <AppLinks landingPageData={appLinkData} align="flex-start" />
          </Stack>
        </Stack>

        <VerticalDivider />

        {/* Column 2: Quick Links */}
        <Stack gap="0px" sx={{ flexShrink: 0 }}>
          <Box sx={{ py: "8px", height: "36px", display: "flex", alignItems: "center" }}>
            <Typography
              sx={{
                fontSize: "18px",
                fontWeight: 700,
                color: "neutral.500",
                letterSpacing: "-0.54px",
                lineHeight: 1.1,
                whiteSpace: "nowrap",
              }}
            >
              {t("Quick Links")}
            </Typography>
          </Box>
          <RouteLinks configData={configData} />
          <RouteLink href={emailHref}>
            <Typography component="span" sx={{
                fontSize: "14px",
                fontWeight: 400,
                color: "neutral.1050",
                letterSpacing: "-0.42px",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                py: "6px",
                cursor: "pointer",
                "&:hover": { color: "primary.main" },
              }}>
              {emailLabel}
            </Typography>
          </RouteLink>
          <RouteLink href={whatsappHref} external>
            <Typography component="span" sx={{
                fontSize: "14px",
                fontWeight: 400,
                color: "neutral.1050",
                letterSpacing: "-0.42px",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                py: "6px",
                cursor: "pointer",
                "&:hover": { color: "primary.main" },
              }}>
              {whatsappLabel}
            </Typography>
          </RouteLink>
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
          ]
            .filter((item) => item.show)
            .map((item) => (
              <RouteLink key={item.href} href={item.href}>
                <Typography component="span" sx={{
                fontSize: "14px",
                fontWeight: 400,
                color: "neutral.1050",
                letterSpacing: "-0.42px",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
                py: "6px",
                cursor: "pointer",
                "&:hover": { color: "primary.main" },
              }}>
                  {t(item.label)}
                </Typography>
              </RouteLink>
            ))}
        </Stack>

      </Box>

      <Box sx={{ display: { xs: "none", md: "block" }, mt: "24px" }}>
        <BadgeStrip configData={configData} t={t} />
      </Box>

    </Box>
  );
};

FooterMiddle.propTypes = {};

export default FooterMiddle;
