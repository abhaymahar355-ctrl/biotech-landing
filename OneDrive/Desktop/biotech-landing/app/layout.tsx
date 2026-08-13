import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner"; 

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});


const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYNTH-GEN | Precision Synthetic Biology Platform",
  description: "Next-generation computational genomics and gene editing platform.",
  keywords: ["Synthetic Biology", "Precision Therapeutics", "Gene Editing", "Genomics", "AI Drug Discovery"],
  authors: [{ name: "Biotech Labs Team" }],
  openGraph: {
    title: "SYNTH-GEN | Precision Synthetic Biology Platform",
    description: "Next-generation computational genomics and gene editing platform.",
    url: "https://synth-gen.vercel.app",
    siteName: "SYNTH-GEN Labs",
    type: "website",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${jetbrainsMono.variable} h-full antialiased dark`}
    >
      <body className="min-h-full flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-emerald-500 selection:text-slate-950">
        {children}
        <Toaster richColors position="bottom-right" />
      </body>
    </html>
  );
}