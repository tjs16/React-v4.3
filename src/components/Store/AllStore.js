import React from "react";
import CssBaseline from "@mui/material/CssBaseline";
import MainLayout from "../layout/MainLayout";
import StoresWithFilter from "../home/stores-with-filter";
import SEO from "../seo";
import { getImageUrl } from "utils/CustomFunctions";

const AllStore = ({ configData }) => {
  return (
    <>
      <CssBaseline />
      <SEO
        title={configData ? `Store` : "Loading..."}
        image="/logo.png"
        businessName={configData?.business_name}
      />

      <MainLayout configData={configData}>
        <StoresWithFilter />
      </MainLayout>
    </>
  );
};

export default AllStore;
