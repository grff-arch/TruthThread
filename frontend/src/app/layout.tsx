
import type {Metadata} from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Truth Thread",
  description: "Follow the thread. Connect the facts.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col antialiased">
        {children}
      </body>
    </html>
  );
}
