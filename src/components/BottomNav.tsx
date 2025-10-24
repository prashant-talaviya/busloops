
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Ticket, QrCode, Bookmark, User } from "lucide-react";
import { Button } from "./ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/", icon: Home, label: "Home" },
  { href: "/tickets", icon: Ticket, label: "Tickets" },
  { href: "/scan", icon: QrCode, label: "Scan" },
  { href: "/saved", icon: Bookmark, label: "Saved" },
  { href: "/profile", icon: User, label: "Profile" },
];

export function BottomNav() {
  const activePath = usePathname();

  return (
    <footer className="sticky bottom-0 left-0 right-0 z-50 border-t bg-background">
      <nav className="flex items-center justify-around h-16">
        {navItems.map(({ href, icon: Icon, label }) => {
          const isActive = activePath === href;
          if (label === "Scan") {
            return (
              <Link
                href={href}
                key={label}
                className="relative -top-4"
              >
                <Button
                  size="icon"
                  className="h-16 w-16 rounded-full bg-primary shadow-lg ring-4 ring-background"
                >
                  <Icon className="h-8 w-8 text-primary-foreground" />
                  <span className="sr-only">{label}</span>
                </Button>
              </Link>
            );
          }
          return (
            <Link
              href={href}
              key={label}
              className="flex flex-col items-center gap-1 text-muted-foreground transition-colors hover:text-primary"
            >
              <Icon
                className={cn(
                  "h-6 w-6",
                  isActive && "text-primary"
                )}
              />
            </Link>
          );
        })}
      </nav>
    </footer>
  );
}
