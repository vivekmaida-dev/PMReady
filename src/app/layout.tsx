import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "PMReady — AI PM Interview Coach for Indian PMs",
  description:
    "Get hiring-manager-level feedback on your PM answers. Stop practicing blind. Built for Indian PMs targeting Swiggy, Razorpay, CRED, Zepto, and more.",
  openGraph: {
    title: "PMReady — AI PM Interview Coach",
    description: "Stop practicing blind. Get real feedback on your PM answers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased`}>{children}</body>
    </html>
  );
}
