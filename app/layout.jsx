import { Inter } from "next/font/google";
import { Changa } from "next/font/google";
import "./globals.css";
import Footer from "./_components/Foot"
import Header from './_components/Head'
import AdSense from "./_components/AdSense"
import localFont from "next/font/local"
const myFont = localFont ({src : "./Fonts/Bahij_TheSansArabic-ExtraBold.ttf"})
const nFont = localFont ({src : "./Fonts/Changa-VariableFont_wght.ttf"})
const abdo = Changa({subsets: ['latin'] })
import Script from "next/script";

export const metadata = {
  metadataBase : new URL ('https://live.sportawy.com'),
  title:{
    default:"Stopandmovie",
    template:"%s - Sportawy Live",
  },
  
  description: "موقع سبورتاوي لايف لنقل المباريات مجانا بجودة عالية دون تقطيع",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
        <head>
        <AdSense/>
        </head>
    <body className={abdo.className}>
      <div className="bg-back">
        <Header/>
        {children}
        <Footer/>
      </div>
    </body>
    </html>
  );
}
