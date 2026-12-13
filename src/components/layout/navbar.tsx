"use client";

import { useState, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ModeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Code2, Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";

const routes = [
  {
    href: "/",
    label: "Home",
  },
  {
    href: "/about",
    label: "About",
  },
  {
    href: "/skills",
    label: "Skills",
  },
  {
    href: "/education",
    label: "Education",
  },
  {
    href: "/experience",
    label: "Experience",
  },
  {
    href: "/projects",
    label: "Projects",
  },
  {
    href: "/achievements",
    label: "Achievements",
  },
  {
    href: "/contact",
    label: "Contact",
  },
];

const DRAG_THRESHOLD = 50;

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const isSwiping = useRef(false);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const SWIPE_START_THRESHOLD = 150; // Increase this value as needed

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  
    if (isOpen) {
      // Allow swiping from anywhere to close the menu
      isSwiping.current = true;
    } else {
      // Increase the touch start area to improve usability
      isSwiping.current = touchStartX.current < SWIPE_START_THRESHOLD;
    }
  };
  
  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isSwiping.current) return;
    
  
    touchEndX.current = e.touches[0].clientX;
    const swipeDistance = touchEndX.current - touchStartX.current;
  
    // If swiping right and menu is closed
    if (swipeDistance > DRAG_THRESHOLD && !isOpen) {
      setIsOpen(true);
      isSwiping.current = false;
    }
    // If swiping left and menu is open
    else if (swipeDistance < -DRAG_THRESHOLD && isOpen) {
      setIsOpen(false);
      isSwiping.current = false;
    }
  };

  const handleTouchEnd = () => {
    isSwiping.current = false;
  };

  return (
    <header 
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/75 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60"
    >
      <div className="container flex h-14 items-center">
        {/* Desktop Navigation */}
        <div className="hidden md:flex w-full items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 via-purple-500 to-cyan-500 text-white shadow-md shadow-indigo-500/25 transition-shadow group-hover:shadow-purple-500/40">
              <Code2 className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
            </div>
          </Link>

          {/* Centered Navigation */}
          <nav className="absolute left-1/2 -translate-x-1/2 flex items-center space-x-1 text-sm font-medium">
            {routes.map((route) => {
              const isActive = pathname === route.href;
              return (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`relative px-3 py-1.5 group transition-colors rounded-md ${
                    isActive
                      ? "text-foreground font-semibold"
                      : "hover:text-foreground text-foreground/60"
                  }`}
                >
                  <span className="relative z-10">{route.label}</span>
                  {isActive ? (
                    <>
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute inset-0 rounded-md bg-gradient-to-r from-indigo-500/15 via-purple-500/15 to-cyan-500/15 border border-indigo-500/20"
                      />
                      <motion.span
                        layoutId="navbar-active-bar"
                        transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        className="absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 w-5 rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400"
                      />
                    </>
                  ) : (
                    <span className="absolute inset-0 rounded-md bg-primary/10 scale-95 opacity-0 transition-all duration-300 ease-out group-hover:scale-100 group-hover:opacity-100" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Theme Toggle */}
          <ModeToggle />
        </div>

        {/* Mobile Navigation */}
        <div className="flex md:hidden items-center justify-between flex-1">
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <Button
              variant="ghost"
              onClick={toggleMenu}
              className="px-0 text-base hover:bg-transparent focus-visible:bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0"
            >
              <Menu className="h-5 w-5" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
            <SheetContent 
              side="left" 
              className="pr-0"
            >
              <SheetHeader>
                <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
                <SheetDescription className="sr-only">
                  Main navigation menu for mobile devices
                </SheetDescription>
              </SheetHeader>
              <div className="flex items-center mb-8">
                <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
                  <Code2 className="h-4 w-4" />
                </div>
              </div>
              <nav className="flex flex-col gap-4">
                {routes.map((route) => {
                  const isActive = pathname === route.href;
                  return (
                    <Link
                      key={route.href}
                      href={route.href}
                      className={`group relative block px-3 py-2 text-lg transition-colors rounded-md`}
                      onClick={handleLinkClick}
                    >
                      <span className={`relative z-10 transition-colors ${
                        isActive
                          ? "text-foreground font-semibold"
                          : "text-foreground/60 group-hover:text-foreground"
                      }`}>{route.label}</span>
                      <span className={`absolute inset-0 rounded-md transition-all duration-300 ease-out ${
                        isActive
                          ? "bg-primary/15 scale-100 opacity-100"
                          : "bg-primary/10 scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100"
                      }`} />
                    </Link>
                  );
                })}
              </nav>
            </SheetContent>
          </Sheet>
          <Link href="/" className="flex items-center space-x-2 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-primary text-primary-foreground">
              <Code2 className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
            </div>
          </Link>
          <ModeToggle />
        </div>
      </div>
    </header>
  );
}