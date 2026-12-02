export const metadata = {
  title: "App do Cliente Megalink · Protótipo",
  description: "Protótipo navegável do novo app do cliente Megalink. Não é o app oficial.",
  robots: { index: false, follow: false },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#1E3661",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body style={{ margin: 0, background: "#dfe6ef" }}>{children}</body>
    </html>
  );
}
