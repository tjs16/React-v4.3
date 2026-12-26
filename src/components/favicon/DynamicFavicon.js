import React from "react";
import Head from "next/head";
const DynamicFavicon = ({ configData }) => {
  return (
    <Head>
      <link
        rel="apple-touch-icon"
        sizes="180x180"
        href={"/favicon.png"}
      />
      <link rel="icon" href={"/favicon.png"} />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={"/favicon.png"}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={"/favicon.png"}
      />
    </Head>
  );
};

DynamicFavicon.propTypes = {};

export default DynamicFavicon;
