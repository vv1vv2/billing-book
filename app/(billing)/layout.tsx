import type { Metadata } from "next";
import "../globals.css";
import MobileNavigator from "./components/MobileNavigator";
export const metadata: Metadata = {
  title: "Billing App",
  description: "your simplest billing app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className="flex flex-col h-dvh w-dvw relative">
        <main className="flex-1 bg-white flex flex-col min-h-0 relative">
            {children}
        </main>
        <MobileNavigator />
      </body>
    </html>
  );
}
