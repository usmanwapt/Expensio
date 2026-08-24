"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/", label: "Dashboard" },
  { href: "/expenses", label: "Expenses" },
  { href: "/expense/new", label: "+ Add" },
] as const;

export function Navigation() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Primary"
      className="sticky top-0 z-10 border-b border-black/10 bg-white dark:border-white/10 dark:bg-black"
    >
      <div className="mx-auto flex max-w-3xl px-4 sm:px-6">
        {LINKS.map((link) => {
          const isActive = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
          return (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex-1 py-3 text-center text-sm font-medium transition-colors sm:flex-none sm:px-4 ${
                isActive
                  ? "text-black dark:text-white"
                  : "text-zinc-500 hover:text-black dark:text-zinc-400 dark:hover:text-white"
              }`}
            >
              {link.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
