import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "十橙智能 - AI 全域增长科技公司",
  description: "通过自研 10X AI 增长引擎与 GEO 方法论，帮助企业在 AI 搜索、智能问答与推荐场景中建立权威信源，提升 AI 可见度、推荐占位与高质量转化。",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="/logo.png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
