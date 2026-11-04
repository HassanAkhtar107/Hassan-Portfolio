import "./globals.css";

export const metadata = {
  title: "Muhammad Hassan Akhtar | Full-Stack Developer",
  description:
    "Portfolio of Muhammad Hassan Akhtar, a Full-Stack Developer building scalable web and mobile products.",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
