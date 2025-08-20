import type { Metadata } from "next";
import { Prompt } from "next/font/google";
import "./globals.css";

const prompt = Prompt({
  subsets: ["latin"],
  weight: ["100" , "200", "300", "400", "500" , "600"]
});


export const metadata: Metadata = {
  title: "Money Share Calculate",
  description: "เว็บคำนวณเงิน",
  keywords: ["เงิน", "แบ่ง", "หาร" ],
  icons:{
    icon: "/next.svg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={prompt.className}
      >
        {children}
      </body>
    </html>
  );
}
