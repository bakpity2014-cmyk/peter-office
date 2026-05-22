import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Peter Office",
  description: "Peter Office application",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
