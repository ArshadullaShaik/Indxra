import "./globals.css";

export const metadata = {
  title: "INDxRA — Digital Studio for India's Local Businesses",
  description:
    "INDxRA builds websites, mobile apps, business software and automation for Indian restaurants, clinics, salons, retail stores and institutes.",
  openGraph: {
    title: "INDxRA — Digital Studio for India's Local Businesses",
    description:
      "INDxRA builds websites, mobile apps, business software and automation for Indian restaurants, clinics, salons, retail stores and institutes.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
