import { Link } from "react-router-dom";
import { TokenProofLogo } from "@/components/TokenProofLogo";

const footerLinks = {
  protocol: {
    title: "Protocol",
    links: [
      { label: "Dashboard", path: "/protocol" },
      { label: "Passport", path: "/passport" },
      { label: "Timeline", path: "/timeline" },
      { label: "Network", path: "/network" },
    ],
  },
  tools: {
    title: "Tools",
    links: [
      { label: "Explorer", path: "/explorer" },
      { label: "Governance", path: "/governance" },
      { label: "API Docs", path: "/api" },
      { label: "Submit Proof", path: "/submit-proof" },
    ],
  },
  company: {
    title: "Company",
    links: [
      { label: "About", path: "/#about" },
      { label: "Documentation", path: "/api" },
      { label: "Compliance", path: "/governance" },
      { label: "Security", path: "/#security" },
    ],
  },
};

const legalLinks = [
  { label: "Privacy Policy", path: "/#privacy" },
  { label: "Terms of Service", path: "/#terms" },
  { label: "Cookie Policy", path: "/#cookies" },
];

export function ModernFooter() {
  return (
    <footer className="relative w-full bg-background text-foreground overflow-hidden">
      <div className="absolute inset-0 flex items-center justify-center px-6 sm:px-8 pointer-events-none">
        <div className="relative w-full max-w-[1080px] h-full">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-foreground/10" />
          <div className="absolute right-0 top-0 bottom-0 w-px bg-foreground/10" />
          <div className="absolute left-0 top-full w-px bg-foreground/10 h-screen" />
          <div className="absolute right-0 top-full w-px bg-foreground/10 h-screen" />
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 sm:px-8 pt-16">
        <div className="relative w-full max-w-[1080px]">
          <div className="absolute bottom-0 left-0 right-0 h-px bg-foreground/10" />
          <div className="absolute bottom-0 right-full h-px bg-foreground/10 w-screen" />
          <div className="absolute bottom-0 left-full h-px bg-foreground/10 w-screen" />
          <div className="absolute -left-0.5 -bottom-0.5 w-1.5 h-1.5 bg-foreground" />
          <div className="absolute -right-0.5 -bottom-0.5 w-1.5 h-1.5 bg-foreground" />
          <div className="relative w-full px-8 sm:px-12 py-12">
            <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-8">
              <div className="lg:max-w-xs">
                <Link to="/" className="flex items-center gap-2">
                  <TokenProofLogo className="h-6 w-6" />
                  <div className="flex flex-col">
                    <span className="text-base font-semibold text-foreground leading-none">
                      TokenProof
                    </span>
                    <span className="text-[8px] font-mono tracking-widest uppercase text-foreground/60 leading-tight mt-0.5">
                      By CompliLedger
                    </span>
                  </div>
                </Link>
                <p className="mt-4 text-sm text-foreground/50 max-w-xs">
                  &copy; 2026 CompliLedger. TokenProof on Anchorage Digital for pre-execution compliance and proof.
                </p>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 lg:gap-16">
                {Object.values(footerLinks).map((section) => (
                  <div key={section.title}>
                    <h3 className="text-xs font-medium uppercase tracking-wider text-foreground/40 mb-5">
                      {section.title}
                    </h3>
                    <ul className="space-y-3">
                      {section.links.map((link) => (
                        <li key={link.label}>
                          <Link
                            to={link.path}
                            className="text-sm text-foreground/70 hover:text-foreground transition-colors"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="relative flex items-center justify-center px-6 sm:px-8 pb-12">
        <div className="relative w-full max-w-[1080px]">
          <div className="pt-8 px-8 sm:px-12">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <a
                href="mailto:contact@compliledger.com"
                className="text-sm text-foreground/70 hover:text-foreground transition-colors"
              >
                Contact us
              </a>
              <div className="flex flex-wrap gap-6">
                {legalLinks.map((link) => (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="text-sm text-foreground/50 hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
