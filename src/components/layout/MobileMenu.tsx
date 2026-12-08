import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { Link, useLocation } from "react-router-dom";
import { X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { navLinks } from "@/data/navigation";
import SocialIconRow from "@/components/common/SocialIcons";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  /** Receives focus back when the menu closes, so it isn't dropped from a
   *  now `aria-hidden` panel (see the layout effect below). */
  triggerRef?: RefObject<HTMLButtonElement | null>;
  onBookConsultation: () => void;
}

export default function MobileMenu({ open, onClose, triggerRef, onBookConsultation }: MobileMenuProps) {
  const location = useLocation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Browsers block `aria-hidden` on an element that still contains focus.
  // If a link inside the drawer has focus when it closes (e.g. Escape was
  // pressed instead of clicking a link), move focus to the button that
  // opened it before the drawer becomes aria-hidden.
  useLayoutEffect(() => {
    if (open) return;
    const active = document.activeElement;
    if (active && asideRef.current?.contains(active)) {
      triggerRef?.current?.focus();
    }
  }, [open, triggerRef]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const toggleMenu = (label: string) => {
    setExpandedMenus(prev =>
      prev.includes(label) ? prev.filter(item => item !== label) : [...prev, label]
    );
  };

  return (
    <>
      <div
        aria-hidden={!open}
        onClick={onClose}
        className={cn(
          "fixed inset-0 z-[60] bg-heading/40 transition-opacity ease-out lg:hidden",
          open ? "pointer-events-auto opacity-100 duration-base" : "pointer-events-none opacity-0 duration-fast"
        )}
      />
      <aside
        ref={asideRef}
        aria-hidden={!open}
        className={cn(
          "fixed right-0 top-0 z-[70] flex h-[100dvh] w-[86%] max-w-sm flex-col overflow-y-auto border-l border-neutral-900/[0.08] bg-paper px-6 py-6 lg:hidden",
          "transition-[transform,opacity] ease-drawer",
          open
            ? "translate-x-0 opacity-100 duration-base"
            : "pointer-events-none translate-x-full opacity-0 duration-fast"
        )}
      >
        <div className="flex items-center justify-between">
          <Link
            to="/"
            onClick={(e) => {
              onClose();
              if (location.pathname === "/") {
                e.preventDefault();
                window.location.reload();
              }
            }}
            aria-label="Navya EdTech home"
            tabIndex={open ? 0 : -1}
          >
            <img
              src="/logo-navy.webp"
              alt="NavyaEdTech"
              width={614}
              height={719}
              decoding="async"
              className="h-11 w-auto object-contain"
            />
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            tabIndex={open ? 0 : -1}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-900/10 bg-paper text-heading transition-[background-color,transform] duration-fast ease-out hover:bg-neutral-50 active:scale-[0.97]"
          >
            <X size={20} strokeWidth={1.75} />
          </button>
        </div>

        <nav aria-label="Mobile" className="mt-8 flex flex-col divide-y divide-neutral-900/[0.08] border-y border-neutral-900/[0.08]">
          {navLinks.map((link) => {
            if (link.children) {
              const isExpanded = expandedMenus.includes(link.label);
              return (
                <div key={link.label}>
                  <button
                    type="button"
                    onClick={() => toggleMenu(link.label)}
                    aria-expanded={isExpanded}
                    tabIndex={open ? 0 : -1}
                    className="flex w-full items-center justify-between py-4 font-display text-xl font-medium text-heading"
                  >
                    {link.label}
                    <ChevronDown
                      size={18}
                      strokeWidth={1.75}
                      aria-hidden
                      className={cn("text-neutral-500 transition-transform duration-fast ease-out", isExpanded && "rotate-180")}
                    />
                  </button>
                  {/* Opacity only: animating height stutters on low-end phones. */}
                  {isExpanded && (
                    <motion.ul
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ duration: 0.16 }}
                      className="flex flex-col pb-3"
                    >
                      {link.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.href}
                            onClick={() => {
                              onClose();
                              if (child.href.startsWith("/#") && location.pathname === "/") {
                                document
                                  .getElementById(child.href.slice(2))
                                  ?.scrollIntoView({ behavior: "smooth" });
                              }
                            }}
                            tabIndex={open ? 0 : -1}
                            className="flex items-center gap-2 py-2 text-[15px] text-neutral-600 hover:text-heading"
                          >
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
                          </Link>
                        </li>
                      ))}
                      {link.href && (
                        <li>
                          <Link
                            to={link.href}
                            onClick={onClose}
                            tabIndex={open ? 0 : -1}
                            className="block py-2 text-[15px] font-medium text-heading"
                          >
                            View all {link.label.toLowerCase()}
                          </Link>
                        </li>
                      )}
                    </motion.ul>
                  )}
                </div>
              );
            }

            const active = location.pathname === link.href;
            return (
              <Link
                key={link.label}
                to={link.href!}
                onClick={onClose}
                tabIndex={open ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between py-4 font-display text-xl font-medium",
                  active ? "text-heading underline underline-offset-4" : "text-heading"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => {
            onClose();
            onBookConsultation();
          }}
          tabIndex={open ? 0 : -1}
          className="mt-8 inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-[15px] font-medium text-white transition-colors duration-fast ease-out hover:bg-primary-light"
        >
          Book free consultation
        </button>

        <div className="mt-8 space-y-3 text-sm text-neutral-600">
          <SocialIconRow includeEmail className="-ml-2" tabIndex={open ? 0 : -1} />
        </div>
      </aside>
    </>
  );
}
