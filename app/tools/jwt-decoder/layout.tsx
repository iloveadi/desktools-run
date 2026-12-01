import ToolJsonLd from "@/components/common/ToolJsonLd";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JWT 디코더 & 토큰 분석기 온라인 — 실시간 JSON Web Token 디버거 | desktools.run",
  description:
    "토큰의 헤더(Header), 페이로드(Payload), 서명(Signature) 및 만료 시각을 서버 전송 없이 브라우저에서 100% 안전하게 디코딩하고 분석하세요.",
  keywords: [
    "jwt decoder",
    "jwt debugger",
    "jwt inspector",
    "decode json web token",
    "jwt parser online",
    "jwt expiration checker",
    "JWT 디코더",
    "JWT 토큰 분석기",
    "JWT デコーダー",
    "decodificador jwt",
    "JWT 解码器"
  ],
  alternates: {
    canonical: "https://desktools.run/tools/jwt-decoder/",
  },
  openGraph: {
    url: "https://desktools.run/tools/jwt-decoder/",
    title: "JWT 디코더 & 토큰 분석기 | desktools.run",
    description: "토큰의 헤더와 페이로드를 서버로 보내지 않고 브라우저에서 안전하게 디코딩 및 분석합니다.",
    type: "website",
    siteName: "desktools.run",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "JWT 디코더 & 토큰 분석기 — desktools.run",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "JWT 디코더 & 토큰 분석기 | desktools.run",
    description: "토큰의 헤더와 페이로드를 서버로 보내지 않고 브라우저에서 안전하게 디코딩 및 분석합니다.",
    images: ["/og-banner.jpg"],
  },
};

export default function Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <ToolJsonLd
        title="JWT 디코더"
        description="토큰의 헤더와 페이로드를 서버로 보내지 않고 브라우저에서 확인합니다."
        toolUrl="https://desktools.run/tools/jwt-decoder/"
      />
      {children}
    </>
  );
}
