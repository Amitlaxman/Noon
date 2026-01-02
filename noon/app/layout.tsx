import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Tenor_Sans } from "next/font/google"; 

// FIX: Updated path to look inside 'app/fonts'
const ttChocolates = localFont({
  src: [
    {
      path: './fonts/TT Chocolates Trial Regular.otf', // Ensure this file exists!
      weight: '400',
      style: 'normal',
    },
    {
      path: './fonts/TT Chocolates Trial Bold.otf', // Ensure this file exists!
      weight: '700',
      style: 'normal',
    },
  ],
  variable: '--font-tt-chocolates',
});

export const metadata: Metadata = {
  title: "Noon - By M&A",
  description: "Bespoke Stationery",
  icons: {
    icon: '/images/icon.png', // This path automatically maps to public/images/icon.png
  },
};

const tenor = Tenor_Sans({ 
  subsets: ["latin"], 
  weight: "400",
  variable: '--font-tt-chocolates' // We keep the variable name same so CSS doesn't break
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${ttChocolates.variable} font-sans bg-noon-black text-noon-cream antialiased`}>
        {children}
      </body>
    </html>
  );
}