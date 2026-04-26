import { ArrowRight, ChevronDown } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import {
  useState,
  useRef,
  useEffect,
  useLayoutEffect,
} from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { TokenProofLogo } from "@/components/TokenProofLogo";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { ConnectionBadge } from "@/components/ConnectionBadge";
import { useMode } from "@/contexts/ModeContext";

type NavItem = {
  label: string;
  path?: string;
  hasDropdown?: boolean;
  items?: { label: string; description: string; path: string }[];
  promo?: { title: string; description: string; path: string };
};

const ease = [0.23, 1, 0.32, 1] as const;

function HamburgerIcon({
  isOpen,
  color = "white",
}: {
  isOpen: boolean;
  color?: string;
}) {
  return (
    <div className="w-6 h-4 relative flex flex-col justify-between cursor-pointer">
      <motion.span
        className="block h-0.5 w-full origin-center rounded-full"
        style={{ backgroundColor: color }}
        animate={isOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease }}
      />
      <motion.span
        className="block h-0.5 w-full origin-center rounded-full"
        style={{ backgroundColor: color }}
        animate={isOpen ? { opacity: 0 } : { opacity: 1 }}
        transition={{ duration: 0.15 }}
      />
      <motion.span
        className="block h-0.5 w-full origin-center rounded-full"
        style={{ backgroundColor: color }}
        animate={isOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
        transition={{ duration: 0.25, ease }}
      />
    </div>
  );
}

function DesktopDropdown({
  label,
  items,
  promo,
  isOpen,
  onOpen,
  onClose,
}: {
  label: string;
  items: { label: string; description: string; path: string }[];
  promo: { title: string; description: string; path: string } | undefined;
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
}) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState<{
    top: number;
    left: number;
  } | null>(null);

  useLayoutEffect(() => {
    if (isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setPosition({
        top: rect.bottom,
        left: rect.left + rect.width / 2,
      });
    } else if (!isOpen) {
      setPosition(null);
    }
  }, [isOpen]);

  return (
    <div className="relative" onMouseEnter={onOpen} onMouseLeave={onClose}>
      <button
        ref={buttonRef}
        className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/80 hover:text-white transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
      >
        {label}
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease }}
        >
          <ChevronDown className="w-4 h-4" aria-hidden="true" />
        </motion.div>
      </button>
      {typeof window !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && position && (
              <div
                className="fixed pt-2 z-[2000]"
                style={{
                  top: position.top,
                  left: position.left,
                  transform: "translateX(-50%)",
                }}
                onMouseEnter={onOpen}
                onMouseLeave={onClose}
              >
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.2, ease }}
                  className="flex items-stretch bg-card border border-border rounded-2xl shadow-lg overflow-hidden p-2 gap-2"
                >
                  <div className="min-w-56">
                    {items.map((item) => (
                      <Link
                        key={item.label}
                        to={item.path}
                        className="block px-4 py-4 rounded-xl hover:bg-muted transition-colors"
                      >
                        <div className="text-sm font-medium text-foreground">
                          {item.label}
                        </div>
                        <div className="text-xs text-muted-foreground mt-0.5">
                          {item.description}
                        </div>
                      </Link>
                    ))}
                  </div>
                  {promo && (
                    <Link
                      to={promo.path}
                      className="group flex flex-col w-56 bg-muted text-foreground rounded-xl overflow-hidden"
                    >
                      <div className="relative flex-1 flex items-center justify-center overflow-hidden">
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-40 h-40 rounded-full border border-white/10" />
                          <div className="absolute w-28 h-28 rounded-full border border-white/15" />
                          <div className="absolute w-16 h-16 rounded-full border border-white/20" />
                        </div>
                      </div>
                      <div className="flex flex-col p-4 pt-2">
                        <h3 className="text-sm font-semibold">{promo.title}</h3>
                        <p className="text-xs text-foreground/70 mt-1 leading-relaxed">
                          {promo.description}
                        </p>
                        <div className="flex justify-start mt-3">
                          <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white/10 transition-colors">
                            <ArrowRight className="w-4 h-4" aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  )}
                </motion.div>
              </div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

function MobileExpandable({
  label,
  items,
  isExpanded,
  onToggle,
  onClose,
}: {
  label: string;
  items: { label: string; description: string; path: string }[];
  isExpanded: boolean;
  onToggle: () => void;
  onClose: () => void;
}) {
  return (
    <div className="border-b border-border">
      <button
        className="flex items-center justify-between py-4 w-full text-base font-medium text-foreground"
        onClick={onToggle}
        aria-expanded={isExpanded}
      >
        {label}
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <ChevronDown
            className="w-5 h-5 text-muted-foreground"
            aria-hidden="true"
          />
        </motion.div>
      </button>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pb-2 space-y-1">
              {items.map((item) => (
                <Link
                  key={item.label}
                  to={item.path}
                  className="block py-2 text-sm text-foreground/80 hover:text-foreground"
                  onClick={onClose}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ModernNavbar() {
  const { mode } = useMode();
  const location = useLocation();
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const closeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const navLinks: NavItem[] = [
    {
      label: "Protocol",
      hasDropdown: true,
      items: [
        { label: "Dashboard", description: "Real-time compliance monitoring", path: "/protocol" },
        { label: "Passport", description: "Authoritative compliance record", path: "/passport" },
        { label: "Timeline", description: "Proof & evaluation history", path: "/timeline" },
        { label: "Network", description: "Network-wide monitoring", path: "/network" },
      ],
      promo: {
        title: "Start Monitoring",
        description: "Track on-ledger compliance state and execution readiness in real time.",
        path: "/protocol",
      },
    },
    {
      label: "Tools",
      hasDropdown: true,
      items: [
        { label: "Explorer", description: "Public compliance verification", path: "/explorer" },
        { label: "Governance", description: "Policy management", path: "/governance" },
        { label: "API Docs", description: "Integration documentation", path: "/api" },
        ...(mode === "developer" ? [{ label: "Submit Proof", description: "Manual proof submission", path: "/submit-proof" }] : []),
      ],
      promo: {
        title: "Developer Tools",
        description: "Explore TokenProof decision flows, verification surfaces, and CompliLedger architecture on Anchorage Digital.",
        path: "/api",
      },
    },
    {
      label: "Explorer",
      path: "/explorer",
    },
  ];

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    setMobileExpanded(null);
  };

  const handleMenuOpen = (label: string) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setActiveMenu(label);
  };

  const handleMenuClose = () => {
    closeTimeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 100);
  };

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current) {
        clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setMobileExpanded(null);
  }, [location.pathname]);

  return (
    <>
      <div
        className="fixed top-0 left-0 w-full h-25 z-[1001] pointer-events-none"
        style={{
          backdropFilter: "blur(15px)",
          WebkitBackdropFilter: "blur(15px)",
          maskImage: "linear-gradient(black 0%, black 40%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(black 0%, black 40%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      <header className="hidden lg:block fixed top-0 left-0 right-0 z-[1003] mix-blend-exclusion">
        <div className="mx-auto flex h-20 w-full items-center justify-between px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
          >
            <Link to="/" className="flex items-center gap-2" aria-label="Home">
              <TokenProofLogo className="h-7 w-7" />
              <div className="flex flex-col">
                <span className="text-base font-semibold text-white leading-none">TokenProof</span>
                <span className="text-[8px] font-mono tracking-widest uppercase text-white/60 leading-tight">
                  By CompliLedger
                </span>
              </div>
            </Link>
          </motion.div>

          <motion.nav
            className="flex items-center gap-1 absolute left-1/2 -translate-x-1/2"
            aria-label="Main navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
          >
            {navLinks.map((link) =>
              link.hasDropdown && link.items ? (
                <DesktopDropdown
                  key={link.label}
                  label={link.label}
                  items={link.items}
                  promo={link.promo}
                  isOpen={activeMenu === link.label}
                  onOpen={() => handleMenuOpen(link.label)}
                  onClose={handleMenuClose}
                />
              ) : (
                <Link
                  key={link.label}
                  to={link.path!}
                  className="px-4 py-2 text-sm font-semibold tracking-tight text-white/80 hover:text-white transition-colors"
                >
                  {link.label}
                </Link>
              )
            )}
          </motion.nav>

          <motion.div
            className="flex items-center gap-3"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3, ease }}
          >
            <ConnectionBadge />
            <ModeSwitcher />
          </motion.div>
        </div>
      </header>

      <header className="lg:hidden fixed top-0 left-0 right-0 z-[1003] mix-blend-exclusion">
        <div className="mx-auto flex h-16 w-full items-center justify-between px-6 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease }}
          >
            <Link to="/" className="flex items-center gap-2" aria-label="Home">
              <TokenProofLogo className="h-6 w-6" />
              <span className="text-base font-semibold text-white">TokenProof</span>
            </Link>
          </motion.div>
          <motion.button
            className="p-2 -mr-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
          >
            <HamburgerIcon isOpen={false} color="white" />
          </motion.button>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden fixed top-0 left-0 right-0 z-[1004] bg-background"
          >
            <div className="flex h-16 w-full items-center justify-between px-6 sm:px-8">
              <Link
                to="/"
                className="flex items-center gap-2"
                aria-label="Home"
                onClick={closeMobileMenu}
              >
                <TokenProofLogo className="h-6 w-6" />
                <span className="text-base font-semibold text-foreground">
                  TokenProof
                </span>
              </Link>
              <button
                className="p-2 -mr-2"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
              >
                <HamburgerIcon isOpen={true} color="currentColor" />
              </button>
            </div>

            <nav
              className="px-6 py-4 overflow-y-auto max-h-[calc(100vh-4rem)]"
              aria-label="Mobile navigation"
            >
              {navLinks.map((link) =>
                link.hasDropdown && link.items ? (
                  <MobileExpandable
                    key={link.label}
                    label={link.label}
                    items={link.items}
                    isExpanded={mobileExpanded === link.label}
                    onToggle={() =>
                      setMobileExpanded(
                        mobileExpanded === link.label ? null : link.label
                      )
                    }
                    onClose={closeMobileMenu}
                  />
                ) : (
                  <Link
                    key={link.label}
                    to={link.path!}
                    className="block py-4 text-base font-medium text-foreground border-b border-border"
                    onClick={closeMobileMenu}
                  >
                    {link.label}
                  </Link>
                )
              )}

              <div className="flex flex-col gap-3 pt-6">
                <ConnectionBadge />
                <ModeSwitcher />
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
