import type { Metadata } from "next";
import "@/styles/globals.scss";

export const metadata: Metadata = {
  title: "dynanyd | explosively dynamic",
  description: "Minimal Next.js application",
  icons: {
    icon: "https://t3lls.com/data/media/icons/dynanyd.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
