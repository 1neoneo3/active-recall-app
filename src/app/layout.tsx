import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Active Recall Learning App",
  description: "Spaced repetition learning application for effective memorization",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <header className="bg-blue-600 text-white p-4">
          <div className="container mx-auto">
            <h1 className="text-2xl font-bold">Active Recall</h1>
            <nav className="mt-2">
              <Link href="/" className="mr-4 hover:underline">ホーム</Link>
              <Link href="/study" className="mr-4 hover:underline">学習</Link>
              <Link href="/cards" className="mr-4 hover:underline">カード管理</Link>
            </nav>
          </div>
        </header>
        <main className="container mx-auto p-4 min-h-screen">
          {children}
        </main>
      </body>
    </html>
  );
}
