"use client";

import Link from "next/link";
import {
  Navbar,
  NavBody,
  MobileNav,
  NavbarLogo,
  NavbarButton,
  MobileNavHeader,
  MobileNavToggle,
  MobileNavMenu,
} from "@/src/components/NavbarComp";
import { useState } from "react";
import { motion } from "motion/react";
import { useAuth, useLogout } from "@/src/hooks/useLogin";

const MONTH_NAMES = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export type ViewMode = "year" | "month" | "day";

interface NavbarCompProps {
  view?: ViewMode;
  year?: number;
  month?: number;
  day?: number;
  onViewChange?: (view: ViewMode) => void;
}

export function NavbarComp({
  view = "year",
  year: yearProp = new Date().getFullYear(),
  month: monthProp = new Date().getMonth() + 1,
  day: dayProp = new Date().getDate(),
  onViewChange,
}: NavbarCompProps) {
  const year = yearProp;
  const month = monthProp;
  const day = dayProp;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hovered, setHovered] = useState<ViewMode | null>(null);
  const { isLoggedIn } = useAuth();
  const { mutate: logout, isPending: isLoggingOut } = useLogout();

  const views: { mode: ViewMode; label: string }[] = [
    { mode: "year", label: `Year ${year}` },
    { mode: "month", label: `Month ${MONTH_NAMES[month - 1] ?? month}` },
    { mode: "day", label: `Date ${day}` },
  ];

  const handleViewClick = (mode: ViewMode) => {
    onViewChange?.(mode);
    setIsMobileMenuOpen(false);
  };

  return (
    <div className="relative w-full">
      <Navbar>
        <NavBody>
          <NavbarLogo />
          <div className="absolute inset-0 flex flex-1 items-center justify-center space-x-2 text-sm font-medium text-zinc-600 lg:flex">
            {views.map(({ mode, label }) => (
              <button
                key={mode}
                type="button"
                onMouseEnter={() => setHovered(mode)}
                onMouseLeave={() => setHovered(null)}
                onClick={() => handleViewClick(mode)}
                className="relative px-4 py-2 text-neutral-600 dark:text-neutral-300"
              >
                {hovered === mode && (
                  <motion.div
                    layoutId="hovered"
                    className="absolute inset-0 h-full w-full rounded-full bg-gray-100 dark:bg-neutral-800"
                  />
                )}
                <span className="relative z-20">{label}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <NavbarButton
                as="button"
                onClick={() => logout()}
                disabled={isLoggingOut}
                variant="secondary"
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </NavbarButton>
            ) : (
              <NavbarButton as={Link} href="/login" variant="secondary">
                Login
              </NavbarButton>
            )}
            <NavbarButton as={Link} href="/profile" variant="primary">View Profile</NavbarButton>
          </div>
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />
            <MobileNavToggle
              isOpen={isMobileMenuOpen}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            />
          </MobileNavHeader>

          <MobileNavMenu
            isOpen={isMobileMenuOpen}
            onClose={() => setIsMobileMenuOpen(false)}
          >
            {views.map(({ mode, label }) => (
              <button
                key={mode}
                type="button"
                onClick={() => handleViewClick(mode)}
                className="block w-full text-left text-neutral-600 dark:text-neutral-300"
              >
                {label}
              </button>
            ))}
            <div className="flex w-full flex-col gap-4">
              {isLoggedIn ? (
                <NavbarButton
                  as="button"
                  onClick={() => {
                    logout();
                    setIsMobileMenuOpen(false);
                  }}
                  disabled={isLoggingOut}
                  variant="secondary"
                  className="w-full"
                >
                  {isLoggingOut ? "Logging out..." : "Logout"}
                </NavbarButton>
              ) : (
                <NavbarButton
                  as={Link}
                  href="/login"
                  onClick={() => setIsMobileMenuOpen(false)}
                  variant="secondary"
                  className="w-full"
                >
                  Login
                </NavbarButton>
              )}
              <NavbarButton
                onClick={() => setIsMobileMenuOpen(false)}
                variant="primary"
                className="w-full"
              >
                Book a call
              </NavbarButton>
            </div>
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </div>
  );
}
