import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gray-100 text-gray-900">
        <header className="bg-green-600 text-white p-4 flex justify-between items-center">
          <h1 className="text-xl font-bold">Fakhar Zaman</h1>
          <nav className="space-x-4">
            <Link href="/" className="hover:underline">Home</Link>
            <Link href="/about" className="hover:underline">About</Link>
            <Link href="/contact" className="hover:underline">Contact</Link>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="bg-gray-800 text-white text-center p-4 mt-6">
          © {new Date().getFullYear()} Fakhar Zaman Fan Page
        </footer>
      </body>
    </html>
  );
}
