import Footer from "@/components/Footer";
import Header from "@/components/Header";
import React from "react";
import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MP-4 | CS391",
  description: "Created by Zacharie Verdieu",
};

export default function RootLayout(
  {children,}:
    Readonly<{children: React.ReactNode;}>
){
  return (
    <html lang="en">
      <body>
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}

