import Sidebar from "@/components/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import QueryProvider from "@/providers/query-provider";
import ThemeWrapper from "@/providers/theme-provider";
import { ClerkProvider } from "@clerk/nextjs";
import type { Metadata } from "next";
import { DM_Mono, Mulish } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const sansFont = Mulish({
  variable: "--font-sans",
  subsets: ["latin"],
});

const monoFont = DM_Mono({
  variable: "--font-mono",
  weight: ["400"],
});

export const metadata: Metadata = {
  title: "Dashboard - Vidmox",
  description:
    "Modern APIs for ingesting, transcoding, and streaming video at scale. Ship upload flows, on-demand playback, and live pipelines without building your own media stack.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en" suppressHydrationWarning>
        <body
          className={`${sansFont.variable} ${monoFont.variable} antialiased`}
        >
          <ThemeWrapper>
            <QueryProvider>
              <div className="flex min-h-screen">
                <Sidebar />
                <TooltipProvider>
                  <main className="flex-1 overflow-y-auto p-6 min-w-0 bg-white dark:bg-[#0A0C10] text-black dark:text-white">
                    {children}
                  </main>
                </TooltipProvider>
              </div>
              <Toaster
                position="top-center"
                theme="system"
                richColors={true}
                visibleToasts={3}
              />
            </QueryProvider>
          </ThemeWrapper>
        </body>
      </html>
    </ClerkProvider>
  );
}
