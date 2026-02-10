
"use client";
import QueryProvider from "@/src/providers/QueryProvider";
import "./globals.css";
//import "cally"
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <QueryProvider>
          {children}
        </QueryProvider>
      </body>
    </html>
  );
}


