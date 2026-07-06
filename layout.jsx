import "./globals.css";

export const metadata = {
  title: "Client Portal — Southern True Digital",
  description: "A secure, invitation-only portal for Southern True Digital clients: onboarding, agreements, brand assets, and project progress in one calm place.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
