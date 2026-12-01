import ToolJsonLd from "@/components/common/ToolJsonLd";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "크론 표현식 해석기 & 스케줄 생성기 — 실시간 Cron 실행 시각 계산 | desktools.run",
  description:
    "크론(Cron) 표현식이 언제 실행되는지 자연어 한국어로 쉽게 해석하고 다음 실행 시각 5회를 실시간으로 계산하세요. 5필드 crontab 빌더 지원, 100% 무료 클라이언트 처리.",
  keywords: [
    "cron parser",
    "cron expression generator",
    "crontab schedule builder",
    "cron human readable",
    "cron next run calculator",
    "Cron 파서",
    "크론 표현식",
    "Cron 計算",
    "generador expresiones cron",
    "Cron 表达式解析"
  ],
  alternates: {
    canonical: "https://desktools.run/tools/cron-parser/",
  },
  openGraph: {
    url: "https://desktools.run/tools/cron-parser/",
    title: "크론 표현식 해석기 & 스케줄 생성기 | desktools.run",
    description: "크론 표현식을 사람이 읽기 쉬운 문장으로 해석하고 다음 실행 시각을 실시간으로 계산합니다.",
    type: "website",
    siteName: "desktools.run",
    images: [
      {
        url: "/og-banner.jpg",
        width: 1200,
        height: 630,
        alt: "크론 표현식 해석기 & 스케줄 생성기 — desktools.run",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "크론 표현식 해석기 & 스케줄 생성기 | desktools.run",
    description: "크론 표현식을 사람이 읽기 쉬운 문장으로 해석하고 다음 실행 시각을 실시간으로 계산합니다.",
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
        title="크론 표현식 해석기"
        description="크론 표현식이 언제 실행되는지 사람이 읽을 수 있게 보여 주고 다음 실행 시각을 계산합니다."
        toolUrl="https://desktools.run/tools/cron-parser/"
      />
      {children}
    </>
  );
}
