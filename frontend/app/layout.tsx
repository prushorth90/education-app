import type { Metadata } from "next";

import { Header } from "@/components/Header";
import { AuthProvider } from "@/context/AuthContext";

import "./globals.css";

export const metadata: Metadata = {
  title: "StudyPath",
  description: "Adaptive learning for university students.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <div className="page-shell">
            <Header />
            {children}
          </div>
        </AuthProvider>
      </body>
    </html>
  );
}