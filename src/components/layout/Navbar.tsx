import { useEffect, useRef, useState } from "react";
import { Link, NavLink as RouterNavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, ChevronDown, ArrowRight } from "lucide-react";
import { navLinks } from "@/data/navigation";
import { easeEntrance } from "@/lib/animations";
import { skipEnterAnimation } from "@/lib/hydration";
import { cn } from "@/lib/utils";
import MobileMenu from "./MobileMenu";
import ConsultationModal from "./ConsultationModal";

// Solid header (no glass); a hairline appears once the page scrolls. Dropdowns
// are plain white panels that fade and rise a few pixels from the trigger.
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [skipEnter] = useState(skipEnterAnimation);
  const location = useLocation();
  const menuToggleRef = useRef<HTMLButtonElement>(null);

  // Close the dropdown on route change
  useEffect(() => {
    setHoveredMenu(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={skipEnter ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3, ease: easeEntrance }}
        className="fixed inset-x-0 top-0 z-50"
        onMouseLeave={() => setHoveredMenu(null)}
      >
        <nav
          aria-label="Main"
          className={cn(
            "w-full border-b bg-paper transition-colors duration-base ease-out",
            scrolled ? "border-neutral-900/[0.08]" : "border-transparent"
          )}
        >
          <div className="relative mx-auto flex w-full max-w-enterprise items-center justify-between px-5 py-2.5 sm:px-8 sm:py-3">
            <Link
              to="/"
              onClick={(e) => {
                if (location.pathname === "/") {
                  e.preventDefault();
                  window.location.reload();
                }
              }}
              className="z-10 flex items-center rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              aria-label="Navya EdTech home"
            >
              <img
                src="/logo-navy.webp"
                alt="NavyaEdTech"
                width={614}
                height={719}
                decoding="async"
                className="h-10 w-auto object-contain sm:h-12"
              />
            </Link>

            {/* Desktop navigation */}
            <div className="hidden h-full items-center gap-1 lg:absolute lg:left-1/2 lg:flex lg:-translate-x-1/2">
              {navLinks.map((link) => {
                const isMenu = !!link.children;
                const isOpen = hoveredMenu === link.label;

                return (
                  <div
                    key={link.label}
                    className="relative flex h-full items-center py-3"
                    onMouseEnter={() => setHoveredMenu(isMenu ? link.label : null)}
                  >
                    {isMenu ? (
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setHoveredMenu(isOpen ? null : link.label)}
                        className={cn(
                          "flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] transition-colors duration-fast ease-out hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                          isOpen ? "text-heading" : "text-neutral-600"
                        )}
                      >
                        {link.label}
                        <ChevronDown
                          size={14}
                          strokeWidth={1.75}
                          aria-hidden
                          className={cn("transition-transform duration-fast ease-out", isOpen && "rotate-180")}
                        />
                      </button>
                    ) : (
                      <RouterNavLink
                        to={link.href!}
                        className={({ isActive }) =>
                          cn(
                            "rounded-lg px-3 py-2 text-[15px] transition-colors duration-fast ease-out hover:text-heading focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                            isActive ? "text-heading" : "text-neutral-600"
                          )
                        }
                      >
                        {link.label}
                      </RouterNavLink>
                    )}

                    {isMenu && (
                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ opacity: 0, y: 4 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 2 }}
                            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                            className={cn(
                              "absolute left-0 top-full mt-1 overflow-hidden rounded-2xl border border-neutral-900/[0.08] bg-paper shadow-[0_8px_24px_rgba(16,21,42,0.08)]",
                              (link.children?.length ?? 0) > 6 ? "w-[90vw] max-w-[640px]" : "w-[400px]"
                            )}
                          >
                            <div className={cn("grid gap-0.5 p-2", (link.children?.length ?? 0) > 6 && "sm:grid-cols-2")}>
                              {link.children?.map((child) => (
                                <Link
                                  key={child.label}
                                  to={child.href}
                                  onClick={() => {
                                    setHoveredMenu(null);
                                    if (child.href.startsWith("/#") && location.pathname === "/") {
                                      document
                                        .getElementById(child.href.slice(2))
                                        ?.scrollIntoView({ behavior: "smooth" });
                                    }
                                  }}
                                  className="flex flex-col gap-0.5 rounded-xl px-3 py-2.5 transition-colors duration-fast ease-out hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                                >
                                  <span className="flex items-center gap-2 text-[15px] font-medium text-heading">
                                    {child.iconSrc && (
                                      <img
                                        src={child.iconSrc}
                                        alt=""
                                        width={585}
                                        height={367}
                                        className="h-4 w-auto shrink-0"
                                      />
                                    )}
                                    <span>{child.label}</span>
                                  </span>
                                  {child.description && (
                                    <span className="text-sm leading-snug text-neutral-600">{child.description}</span>
                                  )}
                                </Link>
                              ))}
                            </div>
                            {link.href && (
                              <Link
                                to={link.href}
                                className="flex items-center justify-between border-t border-neutral-900/[0.08] px-5 py-3 text-sm font-medium text-heading transition-colors duration-fast ease-out hover:bg-neutral-50"
                              >
                                View all {link.label.toLowerCase()}
                                <ArrowRight size={14} strokeWidth={1.75} aria-hidden />
                              </Link>
                            )}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="z-10 flex items-center gap-3">
              <button
                type="button"
                onClick={() => setConsultationOpen(true)}
                className="hidden h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-medium text-white transition-[background-color,transform] duration-fast ease-out hover:bg-primary-light active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 sm:inline-flex"
              >
                Book free consultation
                <ArrowRight size={15} strokeWidth={1.75} aria-hidden="true" />
              </button>
              <button
                ref={menuToggleRef}
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-900/10 bg-paper text-heading transition-[background-color,transform] duration-fast ease-out hover:bg-neutral-50 active:scale-[0.97] lg:hidden"
              >
                <Menu size={20} strokeWidth={1.75} />
              </button>
            </div>
          </div>
        </nav>
      </motion.header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        triggerRef={menuToggleRef}
        onBookConsultation={() => setConsultationOpen(true)}
      />

      <ConsultationModal open={consultationOpen} onOpenChange={setConsultationOpen} />
    </>
  );
}
