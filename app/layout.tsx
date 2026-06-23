import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "㈜이지웹 | 정보통신공사 및 하드웨어 구축",
  description:
    "정보통신공사와 하드웨어 구축을 수행하는 ㈜이지웹 공식 홈페이지입니다.",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
