"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Bars, Xmark } from "@gravity-ui/icons";
import ThemeToggle from "./ThemeToggle";
import { authClient } from "@/lib/auth-client";
import { getCart } from "@/lib/cart";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const [cartCount, setCartCount] = useState(0);
  const [isCartLoading, setIsCartLoading] = useState(true);

  useEffect(() => {
    const updateCount = async () => {
      setIsCartLoading(true);

      if (!user?.id) {
        setCartCount(0);
        setIsCartLoading(false);
        return;
      }

      const cart = await getCart(user.id);
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
      setIsCartLoading(false);
    };

    updateCount();
    window.addEventListener("cart-updated", updateCount);
    return () => window.removeEventListener("cart-updated", updateCount);
  }, [user?.id]);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "Plant Care", href: "/plant-care" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  if (user) {
    const currentUser = user as typeof user & { role?: string };

    const isAdmin = currentUser.role === "admin";

    navLinks.push({
      name: "Dashboard",
      href: isAdmin ? "/dashboard/admin" : "/dashboard/user",
    });

    navLinks.push({
      name: isCartLoading ? "Cart …" : `Cart (${cartCount})`,
      href: "/cart",
    });
  }

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname.startsWith(href);
  };

  const handleLogout = async () => {
    await authClient.signOut();
  };

  return (
    <header className="sticky top-0 z-50 border-b border-green-100 bg-white/90 backdrop-blur-md shadow-sm dark:border-zinc-800 dark:bg-zinc-950/90">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 lg:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Botaniq"
            width={46}
            height={46}
            priority
          />
          <div>
            <h1 className="text-2xl font-bold tracking-wide text-green-700 dark:text-green-500">
              Botaniq
            </h1>
            <p className="text-xs text-gray-500 dark:text-zinc-400">
              Grow Your Green Space
            </p>
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`transition font-medium ${isActive(link.href)
                ? "text-green-700 dark:text-green-400"
                : "text-zinc-600 hover:text-green-700 dark:text-zinc-300 dark:hover:text-green-400"
                }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Side */}
        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />

          {!isPending ? (
            <>
              {session ? (
                <>
                  <Image
                    src={(session.user.image && (session.user.image.startsWith("http") || session.user.image.startsWith("/"))) ? session.user.image : "/avatar.jpg"}
                    alt={session.user.name || "User"}
                    width={40}
                    height={40}
                    className="rounded-full border dark:border-zinc-800"
                  />
                  <button
                    onClick={handleLogout}
                    className="rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600 dark:bg-red-600 dark:hover:bg-red-700 cursor-pointer"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/signin"
                    className="rounded-lg border border-green-600 px-4 py-2 font-medium text-green-700 transition hover:bg-green-50 dark:border-green-500 dark:text-green-400 dark:hover:bg-green-950/30"
                  >
                    Login
                  </Link>
                  <Link
                    href="/auth/signup"
                    className="rounded-lg bg-green-700 px-4 py-2 font-medium text-white transition hover:bg-green-800 dark:bg-green-600 dark:hover:bg-green-700"
                  >
                    Register
                  </Link>
                </>
              )}
            </>
          ) : (
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 animate-pulse rounded-full bg-zinc-200 dark:bg-zinc-800" />
              <div className="h-9 w-24 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-800" />
            </div>
          )}
        </div>

        {/* Mobile Buttons */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            className="text-zinc-700 dark:text-zinc-300 p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? (
              <Xmark width={26} height={26} />
            ) : (
              <Bars width={26} height={26} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="border-t bg-white dark:bg-zinc-950 dark:border-zinc-800 md:hidden">
          <div className="flex flex-col gap-4 p-5">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`font-medium ${isActive(link.href)
                  ? "text-green-700 dark:text-green-400"
                  : "text-zinc-700 dark:text-zinc-300"
                  }`}
              >
                {link.name}
              </Link>
            ))}

            {!isPending && (
              <div className="flex flex-col gap-2 pt-2 border-t border-zinc-100 dark:border-zinc-800">
                {session ? (
                  <button
                    onClick={handleLogout}
                    className="w-full rounded-lg bg-red-500 py-2 text-white font-medium hover:bg-red-600 cursor-pointer"
                  >
                    Logout
                  </button>
                ) : (
                  <>
                    <Link
                      href="/auth/signin"
                      onClick={() => setIsOpen(false)}
                      className="w-full rounded-lg border border-green-700 py-2 text-center text-green-700 dark:border-green-500 dark:text-green-400 font-medium"
                    >
                      Login
                    </Link>
                    <Link
                      href="/auth/signup"
                      onClick={() => setIsOpen(false)}
                      className="w-full rounded-lg bg-green-700 py-2 text-center text-white dark:bg-green-600 dark:hover:bg-green-700 font-medium"
                    >
                      Register
                    </Link>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}