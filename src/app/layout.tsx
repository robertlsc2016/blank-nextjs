import { AuthProvider } from "@/context/AuthContext";
import { GlobalStyle } from "@/styles/GlobalStyle";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "BiEday",
  description: "Exemplo de status bar personalizada",
  themeColor: "rgba(0,0,0,0)", // 👈 transparente (Android)
  manifest: "/manifest.json",
  appleWebApp: {
    statusBarStyle: "black-translucent", // 👈 translúcido no iOS
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
        <meta name="theme-color" content="rgba(0,0,0,0)" />

        {/* meta extra para compatibilidade */}
        <meta name="theme-color" content="#0000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta
          name="apple-mobile-web-app-status-bar-style"
          content="black-translucent"
        />
      </head>
      <body>
        <GlobalStyle />

        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
