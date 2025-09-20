import "./globals.css";
import Link from "next/link";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans bg-gray-50 text-gray-900">
        {/* Navbar */}
        <nav className="flex justify-center gap-6 p-4 bg-green-600 text-white">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/contact">Contact</Link>
        </nav>

        {/* Main Content */}
        <main className="min-h-screen">{children}</main>

        {/* Footer */}
        <footer className="p-4 text-center bg-gray-200 text-gray-700">
          © 2025 Home Decoration. All rights reserved.
        </footer>
      </body>
    </html>
  );
}
