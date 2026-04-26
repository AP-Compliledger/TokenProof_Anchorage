import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { TokenProofLogo } from "@/components/TokenProofLogo";
import { ModeSwitcher } from "@/components/ModeSwitcher";
import { ConnectionBadge } from "@/components/ConnectionBadge";
import { api } from "@/lib/api";
import { useMode } from "@/contexts/ModeContext";
import {
  Menu,
  LayoutDashboard,
  FileCheck2,
  Search,
  Clock,
  Globe,
  Shield,
  Code2,
  Send,
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const baseNavItems = [
  { label: "Dashboard", path: "/protocol", icon: LayoutDashboard },
  { label: "Passport", path: "/passport", icon: FileCheck2 },
  { label: "Explorer", path: "/explorer", icon: Search },
  { label: "Timeline", path: "/timeline", icon: Clock },
  { label: "Governance", path: "/governance", icon: Shield },
  { label: "Network", path: "/network", icon: Globe },
  { label: "API", path: "/api", icon: Code2 },
];

const devNavItems = [
  { label: "Submit Proof", path: "/submit-proof", icon: Send },
];

export function Navbar() {
  const { pathname } = useLocation();
  const { mode } = useMode();
  const [open, setOpen] = useState(false);

  const navItems = [...baseNavItems, ...(mode === "developer" ? devNavItems : [])];

  useEffect(() => {
    api.getHealth();
    const id = setInterval(() => api.getHealth(), 10000);
    return () => clearInterval(id);
  }, []);

  // Close sheet on route change
  useEffect(() => { setOpen(false); }, [pathname]);

  const isActive = (path: string) =>
    pathname === path || (path === "/protocol" && pathname === "/");

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur-sm">
      <div className="container flex h-12 lg:h-14 items-center gap-3 lg:gap-6 px-3 lg:px-4">
        {/* Logo — compact on mobile */}
        <Link to="/protocol" className="flex items-center gap-2 shrink-0 min-w-0">
          <TokenProofLogo className="h-6 w-6 shrink-0" />
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] sm:text-xs font-semibold tracking-tight text-foreground leading-none truncate">
              TokenProof
            </span>
            <span className="text-[8px] sm:text-[10px] font-medium tracking-widest uppercase text-muted-foreground leading-tight truncate hidden xs:block">
              By CompliLedger
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-0.5 ml-1">
          <div className="h-6 w-px bg-border mr-2" />
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "px-3 py-1.5 text-xs font-medium rounded-md transition-colors",
                isActive(item.path)
                  ? "bg-muted text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>

        {/* Right side */}
        <div className="ml-auto flex items-center gap-2">
          <ConnectionBadge />
          <div className="hidden lg:block h-5 w-px bg-border" />
          <div className="hidden lg:block">
            <ModeSwitcher />
          </div>

          {/* Mobile hamburger */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden h-8 w-8 border border-border bg-muted/30"
              >
                <Menu className="h-4 w-4 text-foreground" />
              </Button>
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-[280px] bg-background border-l border-border p-0 flex flex-col"
            >
              {/* Menu header with branding */}
              <div className="px-5 pt-5 pb-4 border-b border-border space-y-2">
                <div className="flex items-center gap-2.5">
                  <TokenProofLogo className="h-6 w-6 shrink-0" />
                  <div className="flex flex-col">
                    <span className="text-sm font-bold tracking-tight text-foreground leading-none">
                      TokenProof
                    </span>
                    <span className="text-[8px] font-mono tracking-[0.15em] uppercase text-muted-foreground mt-0.5">
                      By CompliLedger
                    </span>
                  </div>
                </div>
                {/* Mode toggle inside menu */}
                <div className="pt-1">
                  <ModeSwitcher />
                </div>
              </div>

              {/* Navigation links */}
              <nav className="flex-1 overflow-y-auto py-2 px-2">
                <div className="space-y-0.5">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = isActive(item.path);
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        className={cn(
                          "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors",
                          active
                            ? "bg-primary/10 text-primary border border-primary/20"
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50 border border-transparent"
                        )}
                      >
                        <Icon className={cn("h-4 w-4 shrink-0", active ? "text-primary" : "text-muted-foreground")} />
                        {item.label}
                      </Link>
                    );
                  })}
                </div>
              </nav>

              {/* Footer */}
              <div className="px-4 py-3 border-t border-border">
                <div className="flex items-center gap-2">
                  <ConnectionBadge />
                  <span className="text-[9px] font-mono text-muted-foreground/50 ml-auto">
                    Anchorage v1.0
                  </span>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
