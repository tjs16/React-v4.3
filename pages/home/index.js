import CssBaseline from "@mui/material/CssBaseline";
import Router, { useRouter } from "next/router";
import { useSearchParams } from "next/navigation";
import React, { useCallback, useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { setConfigData } from "redux/slices/configData";
import AiChatBotLauncher from "../../src/components/ai-chatbot/AiChatBotLauncher";
import MainLayout from "../../src/components/layout/MainLayout";
import ModuleWiseLayout from "../../src/components/module-wise-layout";
import ZoneGuard from "../../src/components/route-guard/ZoneGuard";
import SEO from "../../src/components/seo";
import useGetLandingPage from "../../src/api-manage/hooks/react-query/useGetLandingPage";
import { getCommonServerSideProps } from "utils/serverSidePropsHelper";
import { processMetadata } from "utils/fetchPageMetaData";
import { ModuleTypes } from "helper-functions/moduleTypes";
import { getCurrentModuleType } from "helper-functions/getCurrentModuleType";

const Home = ({ metaData, configData }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const zoneRequired = searchParams.get("zone_required");

  useEffect(() => {
    if (zoneRequired) {
      toast.error(t("Please select your delivery location"), {
        id: "zone-required",
      });
      const restParams = new URLSearchParams(searchParams.toString());
      restParams.delete("zone_required");
      const query = restParams.toString();
      router.replace(
        `${router.pathname}${query ? `?${query}` : ""}`,
        undefined,
        { shallow: true },
      );
    }
  }, [zoneRequired]);
  //const { data: dataConfig, refetch: configRefetch } = useGetConfigData();
  const { data: dataLanding, refetch: refetchLanding } = useGetLandingPage();
  const selectedModule = useSelector(
    (state) => state.utilsData?.selectedModule,
  );
  const [currentModuleType, setCurrentModuleType] = useState(
    selectedModule?.module_type ?? null,
  );
  useEffect(() => {
    setCurrentModuleType(selectedModule?.module_type ?? getCurrentModuleType() ?? null);
  }, [selectedModule?.module_type]);
  const isRideModule = currentModuleType === ModuleTypes.RIDE;
  const isServiceModule = currentModuleType === ModuleTypes.SERVICE;
  // Dash sends ai_chat_status (1/0). Hide the floating AI chat launcher
  // when it is explicitly off; missing/unknown keeps the previous behavior.
  const isAiChatEnabled =
    configData?.ai_chat_status !== 0 &&
    configData?.ai_chat_status !== false &&
    configData?.ai_chat_status !== "0";

  const [happyHourActive, setHappyHourActive] = useState(false);
  const handleHappyHourActiveChange = useCallback(
    (active) => setHappyHourActive(active),
    [],
  );

  const metadata = processMetadata(metaData, {
    title: `Home - ${configData?.business_name}`,
    description: metaData?.description || "",
    image: `${metaData?.image || "/logo.png"}`,
    robotsMeta: metaData?.robotsMeta || "",
  });

  useEffect(() => {
    if (configData) {
      if (configData.length === 0) {
        Router.push("/404");
      } else {
        dispatch(setConfigData(configData));
      }
    }
  }, [configData]);
  useEffect(() => {
    if (configData) {
      dispatch(setConfigData(configData));
    }
  }, [configData]);

  return (
    <>
      <CssBaseline />
      {configData && (
        <SEO
          title={metadata.title}
          description={metadata.description}
          image={metadata.image}
          robotsMeta={metadata.robotsMeta}
          configData={configData}
        />
      )}

      <MainLayout
        configData={configData}
        landingPageData={dataLanding}
        onHappyHourActiveChange={handleHappyHourActiveChange}
      >
        <ModuleWiseLayout
          configData={configData}
          landingPageData={dataLanding}
        />
      </MainLayout>
      {!isRideModule && isAiChatEnabled && (
        <AiChatBotLauncher happyHourBannerActive={happyHourActive} />
      )}
    </>
  );
};

export default Home;
export const getServerSideProps = async (context) => {
  return await getCommonServerSideProps(context, "home_page");
};
Home.getLayout = (page) => <ZoneGuard>{page}</ZoneGuard>;
