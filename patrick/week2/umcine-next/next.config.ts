import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // 배포 사이트(https)에서 http 백엔드를 바로 부르면 브라우저가 막아요(혼합 콘텐츠).
  // 그래서 /backend/... 로 들어온 요청을 Vercel 서버가 대신 백엔드(BACKEND_ORIGIN)로 전달해요.
  // 로컬에서는 BACKEND_ORIGIN이 없어서 중계 없이 기존처럼 localhost:8080을 바로 불러요.
  async rewrites() {
    const backendOrigin = process.env.BACKEND_ORIGIN;
    if (!backendOrigin) return [];
    return [{ source: "/backend/:path*", destination: `${backendOrigin}/:path*` }];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
