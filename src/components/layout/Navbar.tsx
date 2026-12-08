"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/routing";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import type { Locale, NavigationItem, SiteSettings } from "@/lib/data/types";
import { cn } from "@/lib/utils";

interface NavbarProps {
  items: NavigationItem[];
  settings: SiteSettings;
}

export function Navbar({ items, settings }: NavbarProps) {
  const t = useTranslations("nav");
  const locale = useLocale() as Locale;
  const pathname = usePathname();
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [showMobileLogo, setShowMobileLogo] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);
  const lastScrollY = useRef(0);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = Math.max(0, window.scrollY);
      setScrolled(currentScrollY > 48);

      if (currentScrollY <= 48) {
        setShowMobileLogo(true);
        lastScrollY.current = currentScrollY;
        return;
      }

      const delta = currentScrollY - lastScrollY.current;
      if (Math.abs(delta) > 6) {
        setShowMobileLogo(delta < 0);
        lastScrollY.current = currentScrollY;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const switchLocale = () => {
    const nextLocale = locale === "en" ? "ar" : "en";
    router.replace(pathname, { locale: nextLocale });
  };

  const isOverHero = isHome && !scrolled && !mobileOpen;

  return (
    <>
      {/* Desktop Fixed Navbar */}
      <header
        className={cn(
          "hidden lg:block fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-architectural backdrop-blur-md border-b overflow-x-hidden",
          isOverHero
            ? "bg-[#141414]/70 text-[#F8F6F1] border-[#B99A55]/30"
            : "bg-[#141414]/95 dark:bg-[#0B0B0B]/95 text-[#F8F6F1] border-[#B99A55]/45 shadow-[0_8px_30px_rgba(0,0,0,0.18)]"
        )}
      >
        <div
          className={cn(
            "flex mx-auto max-w-[1440px] px-10 xl:px-16 items-center justify-between gap-4 transition-all duration-500",
            isOverHero ? "py-4" : "py-3"
          )}
        >
          {/* Brand Logo + Wordmark */}
          <Link
            href="/"
            className="group shrink-0 flex items-center gap-3 focus:outline-none"
          >
            <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-sm border border-[#B99A55]/50 bg-[#141414]">
              <Image
                src="/images/logo.png"
                alt={settings.companyName[locale]}
                fill
                sizes="36px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-editorial text-base xl:text-lg tracking-[0.06em] uppercase font-bold text-[#F8F6F1] whitespace-nowrap leading-none">
                {settings.companyName[locale]}
              </span>
              <span className="text-[9px] tracking-[0.14em] uppercase font-semibold text-[#D8C49A] hidden xl:block whitespace-nowrap mt-1 leading-none">
                {settings.tagline[locale]}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Main navigation"
            className="flex items-center gap-5 xl:gap-7"
          >
            {items.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "relative text-xs font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-300 py-1.5",
                    active
                      ? "text-[#D8C49A]"
                      : "text-[#F8F6F1]/90 hover:text-[#D8C49A]"
                  )}
                >
                  {item.label[locale]}
                  {active && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 inset-x-0 h-[2px] bg-[#B99A55]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Controls */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={switchLocale}
              className="h-9 px-3.5 border border-[#F8F6F1]/30 hover:border-[#B99A55] text-xs font-semibold tracking-[0.1em] text-[#F8F6F1] whitespace-nowrap transition-colors duration-300"
            >
              {locale === "en" ? "العربية" : "English"}
            </button>

            <ThemeToggle className="border-[#F8F6F1]/30 text-[#F8F6F1]" />

            <Link
              href="/contact"
              className={cn(
                "ms-1 inline-flex items-center gap-2 px-4 py-2.5 text-xs uppercase tracking-[0.14em] font-bold whitespace-nowrap transition-all duration-400",
                "bg-[#B99A55] text-[#141414] hover:bg-[#D8C49A]"
              )}
            >
              <span>{t("inquire")}</span>
              <ArrowUpRight className="h-3.5 w-3.5 rtl:-scale-x-100" />
            </Link>
          </div>
        </div>
      </header>

      {/* Mobile Navbar Spacer to prevent layout shift */}
      <div className="lg:hidden h-[102px]" aria-hidden="true" />

      {/* Mobile Fixed Header (Logo bar hides on scroll down, shows on scroll up; Controls bar stays visible) */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-50">
        <motion.div
          initial={false}
          animate={{
            height: showMobileLogo || mobileOpen ? "auto" : 0,
            opacity: showMobileLogo || mobileOpen ? 1 : 0,
          }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden bg-[#141414] text-[#F8F6F1]"
        >
          <div className="flex items-center justify-center px-4 py-2.5 border-b border-white/10">
            <Link
              href="/"
              className="flex items-center justify-center gap-2.5 focus:outline-none max-w-full"
            >
              <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-sm border border-[#B99A55]/50 bg-[#141414]">
                <Image
                  src="/images/logo.png"
                  alt={settings.companyName[locale]}
                  fill
                  sizes="32px"
                  className="object-cover"
                  priority
                />
              </div>
              <span className="font-editorial text-sm sm:text-base tracking-[0.06em] uppercase font-bold text-[#F8F6F1] whitespace-nowrap leading-none">
                {settings.companyName[locale]}
              </span>
            </Link>
          </div>
        </motion.div>

        {/* Mobile Controls Bar (Language, Theme & Sidebar Menu) */}
        <div className="bg-[#141414]/95 dark:bg-[#0B0B0B]/95 backdrop-blur-md text-[#F8F6F1] border-b border-[#B99A55]/45 shadow-[0_8px_30px_rgba(0,0,0,0.18)]">
          <div className="flex items-center justify-center gap-3 px-4 py-2">
            <button
              type="button"
              onClick={switchLocale}
              className="h-8 px-3 border border-[#F8F6F1]/30 hover:border-[#B99A55] text-xs font-semibold tracking-[0.08em] text-[#F8F6F1] whitespace-nowrap transition-colors"
            >
              {locale === "en" ? "العربية" : "English"}
            </button>

            <ThemeToggle className="h-8 w-8 border-[#F8F6F1]/30 text-[#F8F6F1]" />

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t("close") : t("menu")}
              className="h-8 px-3 flex items-center justify-center gap-1.5 border border-[#F8F6F1]/30 hover:border-[#B99A55] text-[#F8F6F1] text-xs font-semibold uppercase tracking-[0.1em] whitespace-nowrap transition-colors"
            >
              {mobileOpen ? (
                <>
                  <X className="h-3.5 w-3.5" />
                  <span>{t("close")}</span>
                </>
              ) : (
                <>
                  <Menu className="h-3.5 w-3.5" />
                  <span>{t("menu")}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Full-Screen Animated Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#141414] text-[#F8F6F1] flex flex-col justify-between px-6 sm:px-10 pt-32 pb-10 overflow-y-auto"
          >
            <div className="absolute top-24 end-6 text-outlined-gold font-editorial text-7xl opacity-30 pointer-events-none">
              00
            </div>

            <nav className="flex flex-col gap-4 my-auto">
              {items.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + idx * 0.06, duration: 0.5 }}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "group flex items-baseline gap-4 py-2 border-b border-white/10",
                      pathname === item.href && "text-[#B99A55]"
                    )}
                  >
                    <span className="font-tech text-xs text-[#B99A55]">
                      0{idx + 1}
                    </span>
                    <span className="font-editorial text-4xl sm:text-5xl tracking-tight group-hover:text-[#B99A55] transition-colors">
                      {item.label[locale]}
                    </span>
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs text-[#8E8B84] space-y-1">
                <p>{settings.phone}</p>
                <p>{settings.email}</p>
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-[#B99A55] text-[#141414] px-6 py-3 text-xs uppercase tracking-[0.2em] font-medium"
              >
                <span>{t("inquire")}</span>
                <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
