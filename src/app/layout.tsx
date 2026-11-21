import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PixelSync — 图片工具矩阵 | 100% 本地处理，文件不上传",
  description:
    "PixelSync 是隐私优先的图片工具站。所有压缩、转换、处理 100% 在浏览器本地完成（WASM/Canvas），文件永不上传服务器。",
  keywords: ["图片压缩", "image compressor", "图片工具", "本地处理", "隐私"],
  openGraph: {
    title: "PixelSync — 图片工具矩阵",
    description: "100% 浏览器本地处理，文件永不上传服务器。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2381599504491005"
          crossOrigin="anonymous"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
