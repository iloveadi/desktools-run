import ToolJsonLd from "@/components/common/ToolJsonLd";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "대소문자 / 표기법 변환기 — UPPERCASE, lowercase, Title Case, camelCase | desktools.run",
  description:
    "영문 대문자, 소문자, Title Case, camelCase, PascalCase, snake_case, kebab-case, CONSTANT_CASE 8가지 표기법으로 즉시 변환하세요.",
  alternates: {
    canonical: "https://desktools.run/tools/text-case/",
  },
  openGraph: {
    url: "https://desktools.run/tools/text-case/",
    title: "대소문자 / 표기법 변환기 | desktools.run",
    description: "영문 대문자, 소문자, Title Case, camelCase, snake_case 등 다양한 표기법으로 즉시 변환합니다.",
    images: [
      {
        url: "https://desktools.run/og-global.jpg",
        width: 1376,
        height: 768,
        alt: "desktools.run — Fast & Free Web Utilities",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "대소문자 / 표기법 변환기 | desktools.run",
    description: "영문 대문자, 소문자, Title Case, camelCase, snake_case 등 다양한 표기법으로 즉시 변환합니다.",
    images: ["https://desktools.run/og-global.jpg"],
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
        title="대소문자 / 표기법 변환기"
        description="영문 대문자, 소문자, Title Case, camelCase, snake_case 등 다양한 표기법으로 즉시 변환하세요."
        toolUrl="https://desktools.run/tools/text-case/"
      />
      {children}
    </>
  );
}
