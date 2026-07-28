"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wallet } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Manage Expense", href: "/manage-expense" },
    { name: "Analytics", href: "/analytics" },
    { name: "Profile", href: "/profile" },
  ];

  return (
    <nav className="flex items-center justify-between px-8 py-4 bg-white shadow-md">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-600 text-white shadow-md">
          <Wallet className="h-6 w-6" />
        </div>

        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            Spend<span className="text-green-600">IQ</span>
          </h1>
          <p className="text-sm text-gray-500 -mt-1">Smart Expense Tracker</p>
        </div>
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center gap-8">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`transition-all duration-200 ${
              pathname === link.href
                ? "text-green-600 font-semibold border-b-2 border-green-600 pb-1"
                : "text-gray-700 hover:text-green-600"
            }`}
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
