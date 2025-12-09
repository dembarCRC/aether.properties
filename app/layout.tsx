import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer"; // <--- Import the Footer

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Aether Properties",
  description: "Modern Real Estate Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen flex flex-col`}>
        <Navbar />
        
        {/* Main content grows to fill space */}
        <main className="flex-grow">
          {children}
        </main>
        
        <Footer /> {/* <--- Add Footer at the bottom */}
      </body>
    </html>
  );
}