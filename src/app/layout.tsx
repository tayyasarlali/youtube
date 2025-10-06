import "./globals.css";

import { ReactNode } from "react";
import Header from "./components/header";

export const metadata = {
  title: "YouTube Clone",
  description: "A modern YouTube clone built with Next.js & Tailwind CSS",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="text-gray-900 bg-gray-50">
        <Header />
        <div className="mx-auto px-4 py-6 max-w-6xl">{children}</div>
      </body>
    </html>
  );
}
