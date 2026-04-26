// ── Shared types for TokenProof ──

export type ComplianceStatus = "certified" | "conditional" | "revoked";

export interface Proof {
  proof_type: string;
  proof_hash: string;
  version: number;
  status: string;
  issued_at: string;
  registry_app_id?: number;
  registry_txid?: string;
  metadata?: Record<string, unknown>;
}

export interface Decision {
  status: ComplianceStatus;
  reason_codes: string[];
  expires_at: string;
  policy_packs: string[];
  proof_snapshot: Record<string, unknown>;
}

export interface ProtocolStatus {
  status: ComplianceStatus;
  last_evaluated?: string;
  proofs: Proof[];
  sources?: { label: string; status: string }[];
}

export interface PassportData {
  token_id: number;
  status: ComplianceStatus;
  policy_packs: string[];
  expires_at: string;
  last_evaluated?: string;
  proofs: Proof[];
  attestation?: Attestation | null;
}

export interface Attestation {
  token_id: number;
  asset_id?: string;
  network: string;
  issued_at?: string;
  status: "minted" | "available";
}

export interface HealthResponse {
  status: string;
}

export interface TimelineEvent {
  type: "proof" | "decision";
  label: string;
  timestamp: string;
  detail: string;
  status?: string;
  version?: number;
}
