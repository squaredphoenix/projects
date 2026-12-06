"use client";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Row, Col } from "react-bootstrap";

import Sidebar from "@/components/Sidebar/Sidebar";
import { PokemonProvider } from "@/context/PokemonContext";

import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Remove this if Next complains because of "use client"
// export const metadata: Metadata = {
//   title: "Pokedex",
//   description: "Pokemon Viewer",
// };

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} m-0 vh-100 overflow-hidden`}>
        <PokemonProvider>
          <Row className="g-0 h-100">
            <Col xs="auto" className="h-100" style={{ padding: "2rem" }}>
              <Sidebar />
            </Col>

            <Col className="p-0 h-100">{children}</Col>
          </Row>
        </PokemonProvider>
      </body>
    </html>
  );
}
