import type { Metadata } from "next";
import { Nunito, Nunito_Sans } from "next/font/google";
import "./globals.css";

const nunitoHeading = Nunito({
  variable: "--font-nunito-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
});

const nunitoBody = Nunito_Sans({
  variable: "--font-nunito-body",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Training & Development - Tobams Group",
  description: "Training and development services by Tobams Group",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${nunitoHeading.variable} ${nunitoBody.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
