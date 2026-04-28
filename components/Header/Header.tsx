"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const linkClass = (path: string) =>
    `hover:text-blue-800 transition ${
      pathname === path
        ? "text-blue-800 font-semibold underline"
        : "text-blue-600"
    }`;

  return (
    <header className="bg-white border-b sticky top-0 z-10">
      <nav className="max-w-5xl mx-auto p-4 flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="font-semibold text-gray-800">
          UX/UI Analyse
        </Link>

        {/* Navigatie */}
        <div className="flex gap-6 text-sm">
          <Link href="/" className={linkClass("/")}>Home</Link>
          <Link href="/artikel1" className={linkClass("/artikel1")}>Artikel 1</Link>
          <Link href="/artikel2" className={linkClass("/artikel2")}>Artikel 2</Link>
          <Link href="/artikel3" className={linkClass("/artikel3")}>Artikel 3</Link>
        </div>

      </nav>
    </header>
  );
}