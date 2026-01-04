"use client";
import Link from "next/link";
import { Logo } from "@/components/ui/logo";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import React from "react";
import { cn } from "@/lib/utils";
import { ModeToggle } from "@/components/layout/theme-toggle";

const menuItems = [
  { name: "About", href: "#about" },
  { name: "Features", href: "#features" },
  { name: "Products", href: "#products" },
  { name: "Contact", href: "#contact" },
];

function Header() {
  const [menuState, setMenuState] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Determine if we should use light (white) text/icons
  const useLightText = !isScrolled && !menuState;

  return (
    <header>
      <nav
        data-state={menuState ? "active" : "inactive"}
        className="fixed z-20 w-full px-2"
      >
        <div
          className={cn(
            "mx-auto mt-2 max-w-6xl px-6 shadow-lg transition-all duration-300 lg:px-12",
            isScrolled &&
              "bg-background/60 max-w-4xl lg:rounded-full rounded-3xl backdrop-blur-lg lg:px-8",
          )}
        >
          <div className="relative flex flex-wrap items-center justify-between gap-6 py-3 lg:gap-0 lg:py-4">
            <div className="flex w-full justify-between lg:w-auto">
              <Link
                href="/"
                aria-label="home"
                className="flex items-center space-x-2"
              >
                <Logo isLight={useLightText} />
              </Link>
              <div className="flex gap-3 items-center">
                <div className="lg:hidden block">
                  <ModeToggle />
                </div>
                <button
                  onClick={() => setMenuState(!menuState)}
                  aria-label={menuState ? "Close Menu" : "Open Menu"}
                  className="relative z-20 -m-2.5 -mr-4 block cursor-pointer p-2.5 lg:hidden"
                >
                  <Menu
                    className={cn(
                      "data-[state=active]:rotate-180 data-[state=active]:scale-0 data-[state=active]:opacity-0 m-auto size-6 transition-all duration-200",
                      useLightText ? "text-white" : "text-foreground",
                    )}
                    data-state={menuState ? "active" : "inactive"}
                  />
                  <X
                    className={cn(
                      "data-[state=active]:rotate-0 data-[state=active]:scale-100 data-[state=active]:opacity-100 absolute inset-0 m-auto size-6 -rotate-180 scale-0 opacity-0 transition-all duration-200",
                      useLightText ? "text-white" : "text-foreground",
                    )}
                    data-state={menuState ? "active" : "inactive"}
                  />
                </button>
              </div>
            </div>

            <div className="absolute inset-0 m-auto hidden size-fit lg:block">
              <ul className="flex gap-8 text-sm">
                {menuItems.map((item, index) => (
                  <li key={index}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuState(false)}
                      className={cn(
                        "block duration-150 font-medium",
                        useLightText
                          ? "text-white/80 hover:text-white"
                          : "text-muted-foreground hover:text-foreground",
                      )}
                    >
                      <span>{item.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={cn(
                "bg-background text-foreground mb-6 hidden w-full flex-wrap items-center justify-end space-y-8 rounded-3xl border p-6 shadow-2xl shadow-zinc-300/20 md:flex-nowrap lg:m-0 lg:flex lg:w-fit lg:gap-6 lg:space-y-0 lg:border-transparent lg:bg-transparent lg:p-0 lg:shadow-none dark:shadow-none dark:lg:bg-transparent",
                menuState && "block lg:flex",
              )}
            >
              <div className="lg:hidden">
                <ul className="space-y-6 text-base">
                  {menuItems.map((item, index) => (
                    <li key={index}>
                      <Link
                        href={item.href}
                        onClick={() => setMenuState(false)}
                        className="text-muted-foreground hover:text-foreground block duration-150 font-medium"
                      >
                        <span>{item.name}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex w-full flex-col space-y-3 sm:flex-row sm:gap-3 sm:space-y-0 md:w-fit">
                {/* Mobile/Tablet Button - Hidden when scrolled on desktop */}
                <Button
                  asChild
                  size="sm"
                  className={cn(
                    isScrolled && "lg:hidden",
                    "bg-secondary border-2 border-secondary text-primaryDarker hover:bg-primary hover:border-primary hover:text-secondaryLighter transition rounded-full px-8",
                  )}
                >
                  <Link href="#contact">
                    <span>Get Started</span>
                  </Link>
                </Button>

                {/* Desktop Scrolled Button - Only shows when scrolled on desktop */}
                <Button
                  asChild
                  size="sm"
                  className={cn(
                    isScrolled
                      ? "lg:inline-flex bg-secondary hidden border-2 border-secondary text-primaryDarker hover:bg-primary hover:border-primary hover:text-secondaryLighter transition rounded-full px-8"
                      : "hidden",
                  )}
                >
                  <Link href="#contact">
                    <span>Get Started</span>
                  </Link>
                </Button>

                <div
                  className={cn("hidden sm:block transition-all duration-200")}
                >
                  <ModeToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Header;
