"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

export default function Header() {
  const pathname = usePathname();

  const links = [
    { name: "Home", href: "/" },
    { name: "Trending", href: "/trending" },
    { name: "About", href: "/about" },
  ];

  return (
    <header className="z-50 sticky top-0 bg-white border-b shadow-md">
      <div className="flex items-center justify-between mx-auto p-4 max-w-6xl">
        {/* Left - Logo */}
        <Link href="/" className="flex items-center gap-2">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/b/b8/YouTube_Logo_2017.svg"
            alt="Logo"
            className="h-6"
          />
          <span className="font-bold text-lg">Clone</span>
        </Link>

        {/* Center - Nav Links */}
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`${
                pathname === link.href
                  ? "text-red-500 font-semibold"
                  : "text-gray-700 hover:text-red-500"
              } transition`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right - Search */}
        <div className="flex items-center px-3 py-1.5 w-40 bg-gray-100 rounded-full sm:w-64">
          <Search className="h-4 w-4 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="ml-2 w-full text-sm bg-transparent outline-none"
          />
        </div>
      </div>
    </header>
  );
}
