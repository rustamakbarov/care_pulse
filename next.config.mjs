// import { withSentryConfig } from "@sentry/nextjs";
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {

//   typescript: {
//     ignoreBuildErrors: true,
//   },
//   eslint: {
//     ignoreDuringBuilds: true,
//   },
// };

// export default withSentryConfig(nextConfig, {

//   org: "by-rm",
//   project: "javascript-nextjs",

//   silent: !process.env.CI,

//   widenClientFileUpload: true,

//   disableLogger: true,

//   automaticVercelMonitors: true,
// });

import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default withSentryConfig(nextConfig, {
  org: "by-rm",
  project: "javascript-nextjs",
  silent: !process.env.CI,
  widenClientFileUpload: true,
  disableLogger: true,
  automaticVercelMonitors: true,
});
