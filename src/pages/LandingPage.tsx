import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Hero } from "@/components/Hero";
import { ModernFooter } from "@/components/ModernFooter";
import {
  Shield,
  FileCheck2,
  Search,
  Clock,
  Globe,
  Code2,
  CheckCircle2,
  AlertCircle,
  XCircle,
  ArrowRight,
  Sparkles,
  Users,
  Building2,
  TrendingUp,
} from "lucide-react";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background via-background to-muted/20">
      {/* Hero Section with WebGL Shader Animation */}
      <Hero />

      {/* Features Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Core Features</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Complete Compliance Infrastructure
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              TokenProof extends Anchorage Digital with pre-execution compliance, decision transparency, and proof-backed operational control
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>TokenProof</CardTitle>
                <CardDescription>
                  Gives Anchorage Digital a policy-aware issuance control layer for issuer authorization,
                  reserve sufficiency, asset classification, and jurisdictional approval before minting.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <FileCheck2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>CompliGate</CardTitle>
                <CardDescription>
                  Adds transaction-level permissioning so Anchorage Digital can control who transacts,
                  how much moves, where value flows, and which counterparties remain eligible.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Search className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>SettlementGuard</CardTitle>
                <CardDescription>
                  Protects settlement finalization with pre-settlement validation across asset legitimacy,
                  custody conditions, collateral status, and regulatory alignment.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Proof Bundle</CardTitle>
                <CardDescription>
                  Produces an auditable record for every decision, including artifact ID, decision result,
                  reason codes, rule version, evaluation context, and timestamp.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Verification APIs</CardTitle>
                <CardDescription>
                  Supports internal teams, counterparties, and regulators with proof retrieval,
                  receipt validation, and audit-ready evidence inspection.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/50 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Code2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Execution Mapping</CardTitle>
                <CardDescription>
                  Cleanly maps Anchorage Digital execution services to the CompliLedger enforcement layer,
                  ensuring compliance is evaluated before capital movement or settlement.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Architecture Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Architecture Model</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Purpose-Built for Anchorage Digital Operations
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              TokenProof fits naturally into Anchorage Digital&apos;s execution environment by introducing a dedicated
              enforcement layer that evaluates requests, governs approvals, and produces proof before execution.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <Card className="border-2 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <TrendingUp className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Anchorage Platform</CardTitle>
                <CardDescription>
                  Anchorage Digital provides the institutional execution environment across issuance,
                  custody, trading, and Atlas settlement where governed financial activity originates.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>CompliLedger Enforcement Layer</CardTitle>
                <CardDescription>
                  TokenProof, CompliGate, and SettlementGuard introduce pre-execution control,
                  enabling Anchorage Digital to govern issuance, transfers, and settlement with consistency.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 hover:border-primary/40 transition-all hover:shadow-lg">
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-primary" />
                </div>
                <CardTitle>Proof & Audit Layer</CardTitle>
                <CardDescription>
                  Proof bundles, cryptographic hashing, anchoring, and verification interfaces make every
                  decision inspectable, regulator-ready, and defensible for enterprise stakeholders.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Compliance Status Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Compliance Framework</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Decision States Built for Institutional Governance
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Clear, operationally meaningful decision states for governed assets, regulated transfers, and settlement readiness
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-2 border-green-500/20 bg-green-500/5">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-green-500/10 flex items-center justify-center mb-4">
                  <CheckCircle2 className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <CardTitle className="text-green-600 dark:text-green-400">Certified</CardTitle>
                <CardDescription>
                  Active and eligible for governed execution. Required proofs are present,
                  validated, and policy-aligned.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-yellow-500/20 bg-yellow-500/5">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-yellow-500/10 flex items-center justify-center mb-4">
                  <AlertCircle className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <CardTitle className="text-yellow-600 dark:text-yellow-400">Conditional</CardTitle>
                <CardDescription>
                  Eligible only under stated policy constraints. Additional evidence or
                  reviewer action may still be required.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-2 border-red-500/20 bg-red-500/5">
              <CardHeader>
                <div className="h-12 w-12 rounded-full bg-red-500/10 flex items-center justify-center mb-4">
                  <XCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
                </div>
                <CardTitle className="text-red-600 dark:text-red-400">Revoked</CardTitle>
                <CardDescription>
                  Execution should be blocked until compliance is restored. Critical policy
                  requirements are missing or have failed.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Use Cases</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Why TokenProof Matters to Anchorage Digital
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From issuance teams to regulators, TokenProof helps Anchorage Digital operate with stronger controls, better evidence, and higher confidence
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="space-y-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Building2 className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold">For Anchorage Issuance Teams</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Use TokenProof to validate issuance requests before mint approval</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Apply CompliGate permits before transfers or transaction execution</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Generate proof bundles and decision artifacts for every approval outcome</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Maintain issuance policy state with versioned rule packs such as GENIUS_V1</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Shield className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold">For Risk, Compliance, and Regulators</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Inspect TokenProof, CompliGate, and SettlementGuard decisions independently</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Access authoritative audit trails, hashes, and proof lineage</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Verify reason codes, rule versions, and evaluation context</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Observe compliance posture across issuance, transaction, and settlement flows</span>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <div className="h-14 w-14 rounded-xl bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center">
                <Users className="h-7 w-7 text-white" />
              </div>
              <h3 className="text-xl font-bold">For Anchorage Market Operations</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Turn Anchorage Digital requests into governed approval flows before execution</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Issue transaction permits with CompliGate before market operations continue</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Validate settlement readiness with SettlementGuard before finalization</span>
                </li>
                <li className="flex items-start gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span>Confirm proof-backed execution paths before mint, transfer, or settlement</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Stack Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <Badge className="mb-4">Technology</Badge>
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Product and Platform Alignment
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Product surfaces aligned to the execution, enforcement, and proof layers that Anchorage Digital stakeholders care about most
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Frontend</CardTitle>
                <CardDescription className="text-sm space-y-1">
                  <div>React 18 + TypeScript</div>
                  <div>Vite Build Tool</div>
                  <div>Tailwind CSS</div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">UI Components</CardTitle>
                <CardDescription className="text-sm space-y-1">
                  <div>shadcn/ui</div>
                  <div>Radix UI Primitives</div>
                  <div>Lucide Icons</div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Data Layer</CardTitle>
                <CardDescription className="text-sm space-y-1">
                  <div>TanStack Query</div>
                  <div>React Router v6</div>
                  <div>Recharts</div>
                </CardDescription>
              </CardHeader>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Products</CardTitle>
                <CardDescription className="text-sm space-y-1">
                  <div>TokenProof</div>
                  <div>CompliGate</div>
                  <div>SettlementGuard</div>
                  <div>Proof & Audit Layer</div>
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 lg:py-28">
        <div className="container mx-auto px-4">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-background to-background">
            <CardContent className="p-12 lg:p-16">
              <div className="max-w-3xl mx-auto text-center space-y-8">
                <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-primary/10 mb-4">
                  <Sparkles className="h-8 w-8 text-primary" />
                </div>
                <h2 className="text-3xl lg:text-4xl font-bold">
                  Ready to Get Started?
                </h2>
                <p className="text-lg text-muted-foreground">
                  Explore how TokenProof can strengthen Anchorage Digital issuance, transaction governance, and settlement assurance
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                  <Button asChild size="lg" className="text-base gap-2">
                    <Link to="/protocol">
                      <TrendingUp className="h-5 w-5" />
                      View Dashboard
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="text-base gap-2">
                    <Link to="/api">
                      <Code2 className="h-5 w-5" />
                      Integration Model
                    </Link>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <ModernFooter />
    </div>
  );
}
