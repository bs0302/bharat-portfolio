import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, profile } from "../../data/profile";
import { useTheme } from "../../providers/ThemeProvider";
import { hoverMediumTransition, hoverTransition } from "../../lib/motion";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#home");
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.getElementById("main-content")?.setAttribute("aria-hidden", "true");
      window.addEventListener("keydown", handleEscape);
    } else {
      document.body.style.overflow = "unset";
      document.getElementById("main-content")?.removeAttribute("aria-hidden");
      window.removeEventListener("keydown", handleEscape);
    }
    return () => {
      document.body.style.overflow = "unset";
      document.getElementById("main-content")?.removeAttribute("aria-hidden");
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 16);
          ticking = false;
        });
        ticking = true;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = ["home", ...navItems.map((item) => item.href.replace("#", ""))];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveHref(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  const closeMenu = (href: string) => {
    setActiveHref(href);
    setIsOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out ${
        isScrolled
          ? "h-[64px] bg-primary/75 backdrop-blur-md border-b border-border/50"
          : "h-[72px] bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="relative z-50 mx-auto flex h-full max-w-7xl items-center justify-between px-6 sm:px-8 lg:px-12"
      >
        {/* Left: Logo */}
        <a
          href="#home"
          aria-label="Home"
          className="group flex flex-1 items-center justify-start gap-3 transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero focus-visible:ring-offset-2 focus-visible:ring-offset-bg-primary"
        >
          <span className="font-mono text-sm font-semibold tracking-wide text-primary">
            {profile.initials}
          </span>
          <span className="text-sm font-medium text-secondary sm:block">
            Bharat Gadekar
          </span>
        </a>

        {/* Center: Desktop Links */}
        <div className="hidden h-full items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeHref === item.href;
            const accentClass = item.href === "#about" ? "hover:text-accent-about text-accent-about bg-accent-about" :
                               item.href === "#projects" ? "hover:text-accent-projects text-accent-projects bg-accent-projects" :
                               item.href === "#tech" ? "hover:text-accent-tech text-accent-tech bg-accent-tech" :
                               item.href === "#journey" ? "hover:text-accent-journey text-accent-journey bg-accent-journey" :
                               item.href === "#contact" ? "hover:text-accent-contact text-accent-contact bg-accent-contact" :
                               "hover:text-accent-hero text-accent-hero bg-accent-hero";
            
            /* Extract the text/bg specific classes */
            const hoverClass = accentClass.split(' ')[0];
            const activeTextClass = accentClass.split(' ')[1];
            const activeBgClass = accentClass.split(' ')[2];

            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className={`group relative flex h-full items-center px-4 rounded-md text-[15px] font-medium transition-colors duration-250 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero ${
                  isActive ? activeTextClass : `text-muted ${hoverClass}`
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className={`absolute bottom-0 left-4 right-4 h-[2px] rounded-full ${activeBgClass}`}
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                {!isActive && (
                  <div className="absolute bottom-0 left-4 right-4 h-[2px] origin-left scale-x-0 overflow-hidden transition-transform duration-[220ms] ease-out group-hover:scale-x-100">
                    <div className={`h-full w-full rounded-full ${activeBgClass}`} />
                  </div>
                )}
              </a>
            );
          })}
        </div>

        {/* Right: Actions */}
        <div className="flex flex-1 items-center justify-end gap-4">
            <motion.a
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            transition={hoverTransition}
            href={profile.resumeHref}
            download
            className="hidden h-9 items-center gap-2 rounded-lg border border-border/50 bg-secondary/50 px-4 text-[13px] font-medium text-primary transition-all duration-150 ease-out hover:border-accent-hero/40 hover:bg-accent-hero/10 hover:text-accent-hero hover:shadow-[0_0_15px_rgba(59,130,246,0.15)] sm:inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero"
          >
            <Download size={14} />
            Resume
          </motion.a>

          <motion.button
            whileTap={{ scale: 0.92 }}
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label="Toggle navigation"
            className="z-50 -mr-3 p-3 text-primary transition-colors duration-200 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero rounded-lg"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Full Screen Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -20, filter: "blur(10px)" }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-primary/95 px-6 backdrop-blur-2xl lg:hidden overscroll-none"
          >
            <div className="flex w-full max-w-sm flex-col items-center gap-4">
              {navItems.map((item) => (
                <motion.a
                  whileTap={{ scale: 0.96 }}
                  key={item.href}
                  href={item.href}
                  onClick={() => closeMenu(item.href)}
                  className={`flex min-h-[48px] w-full items-center justify-center rounded-xl text-3xl font-bold tracking-tight transition-all active:bg-secondary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero ${
                    activeHref === item.href ? "text-primary bg-secondary/5" : "text-secondary hover:text-primary"
                  }`}
                >
                  {item.label}
                </motion.a>
              ))}
            </div>

            <div className="mt-12 w-full max-w-sm">
              <motion.a
                whileTap={{ scale: 0.96 }}
                href={profile.resumeHref}
                download
                className="flex w-full min-h-[48px] items-center justify-center gap-2 rounded-xl border border-border/50 bg-secondary/80 text-[16px] font-semibold text-primary transition-all active:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-hero"
              >
                <Download size={18} />
                Download Resume
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}