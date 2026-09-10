"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wallet, Menu, X } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  const navLinks = [
    { name: "Dashboard", href: "/dashboard" },
    { name: "Manage Expense", href: "/manage-expense" },
    { name: "Analytics", href: "/analytics" },
    { name: "Profile", href: "/profile" },
  ];

  const handleLinkClick = (): void => {
    setIsMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md">
      {/* Main Navbar */}
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 md:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-3"
          onClick={handleLinkClick}
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-600 text-white shadow-md sm:h-11 sm:w-11">
            <Wallet className="h-5 w-5 sm:h-6 sm:w-6" />
          </div>

          <div>
            <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">
              Spend<span className="text-green-600">IQ</span>
            </h1>

            {/* Hide subtitle on very small screens */}
            <p className="hidden text-sm text-gray-500 sm:block">
              Smart Expense Tracker
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`transition-all duration-200 ${
                pathname === link.href
                  ? "border-b-2 border-green-600 pb-1 font-semibold text-green-600"
                  : "text-gray-700 hover:text-green-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="border-t border-gray-100 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className={`rounded-lg px-4 py-3 transition-colors ${
                  pathname === link.href
                    ? "bg-green-50 font-semibold text-green-600"
                    : "text-gray-700 hover:bg-gray-50 hover:text-green-600"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
