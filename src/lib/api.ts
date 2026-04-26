const API_KEY = import.meta.env.VITE_API_KEY || "";

export function getApiKey(): string {
  return API_KEY;
}

// ── Connection state tracking ──────────────────────────
type ConnectionState = "connected" | "degraded" | "offline";
let currentConnectionState: ConnectionState = "connected";
let connectionListeners: Array<(state: ConnectionState) => void> = [];
let lastToastState: ConnectionState = "connected";

export function getConnectionState(): ConnectionState {
  return currentConnectionState;
}

export function onConnectionStateChange(fn: (state: ConnectionState) => void): () => void {
  connectionListeners.push(fn);
  return () => {
    connectionListeners = connectionListeners.filter((l) => l !== fn);
  };
}

function setConnectionState(state: ConnectionState) {
  const prev = currentConnectionState;
  currentConnectionState = state;
  if (prev !== state) {
    connectionListeners.forEach((fn) => fn(state));
  }
}

export function getLastToastState(): ConnectionState {
  return lastToastState;
}

export function setLastToastState(state: ConnectionState) {
  lastToastState = state;
}

// ── Core request helpers ───────────────────────────────

const MOCK_DELAY_MS = 120;
const STORE_KEY = "anchorage_digital_frontend_store";

function hashCode(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (Math.imul(31, hash) + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

function isoOffset(minutesAgo: number): string {
  return new Date(Date.now() - minutesAgo * 60 * 1000).toISOString();
}

function shortHash(value: string): string {
  return hashCode(value).toString(16).padStart(8, "0").repeat(8).slice(0, 64);
}

function mockDelay<T>(value: T): Promise<T> {
  setConnectionState("connected");
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(value), MOCK_DELAY_MS);
  });
}

// ── Types ──────────────────────────────────────────────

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
  status: "certified" | "conditional" | "revoked";
  reason_codes: string[];
  expires_at: string;
  policy_packs: string[];
  proof_snapshot: Record<string, unknown>;
}

export interface ProtocolStatus {
  status: "certified" | "conditional" | "revoked";
  last_evaluated?: string;
  proofs: Proof[];
  sources?: { label: string; status: string }[];
}

export interface PassportData {
  token_id: number;
  status: "certified" | "conditional" | "revoked";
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

export interface OnChainRecord {
  anchor_status: "anchored" | "pending" | "not_anchored";
  registry_app_id?: number;
  transaction_id?: string;
  onchain_decision?: string;
  timestamp?: string;
}

export interface GovernedState {
  decision_status: string;
  evaluated_at: string;
  policy_version: string;
  decision_engine_version?: string;
  snapshot_hash: string;
  anchor_status: string;
  registry_app_id?: number;
  transaction_id?: string;
}

export interface CertificateRecord {
  certificate_id: string;
  token_id: number;
  asset_classification?: string;
  issuer_legal_name?: string;
  issuer_registration_status?: string;
  jurisdiction?: string;
  decision_status: string;
  policy_version: string;
  decision_version?: string;
  snapshot_hash?: string;
  evaluated_at?: string;
  anchor_status?: string;
  registry_app_id?: number;
  transaction_id?: string;
  expires_at?: string;
  proof_snapshot?: Record<string, unknown>;
}

interface MockStore {
  proofsByToken: Record<number, Proof[]>;
  stateHistoryByToken: Record<number, GovernedState[]>;
  anchorHistoryByToken: Record<number, OnChainRecord[]>;
  attestationByToken: Record<number, Attestation>;
  certificateByToken: Record<number, CertificateRecord>;
}

function getStore(): MockStore {
  try {
    const raw = window.localStorage.getItem(STORE_KEY);
    if (!raw) {
      return {
        proofsByToken: {},
        stateHistoryByToken: {},
        anchorHistoryByToken: {},
        attestationByToken: {},
        certificateByToken: {},
      };
    }
    return JSON.parse(raw) as MockStore;
  } catch {
    return {
      proofsByToken: {},
      stateHistoryByToken: {},
      anchorHistoryByToken: {},
      attestationByToken: {},
      certificateByToken: {},
    };
  }
}

function setStore(store: MockStore) {
  window.localStorage.setItem(STORE_KEY, JSON.stringify(store));
}

function getBaseStatus(tokenId: number): "certified" | "conditional" | "revoked" {
  const variants: Array<"certified" | "conditional" | "revoked"> = ["certified", "conditional", "revoked"];
  return variants[tokenId % variants.length];
}

function getPolicyPacks(tokenId: number): string[] {
  return [
    "GENIUS_V1",
    tokenId % 2 === 0 ? "TRANSFER_CONTROLS_V1" : "ASSET_ATTESTATION_V1",
    "JURISDICTION_RULES_V1",
  ];
}

function buildDefaultProofs(tokenId: number): Proof[] {
  const issuedBase = tokenId % 17;
  return [
    {
      proof_type: "issuer_identity",
      proof_hash: shortHash(`issuer-${tokenId}`),
      version: 2,
      status: "verified",
      issued_at: isoOffset(issuedBase + 180),
      metadata: { source: "frontend_mock", platform: "Anchorage Digital", product: "TokenProof" },
    },
    {
      proof_type: "asset_classification",
      proof_hash: shortHash(`classification-${tokenId}`),
      version: 1,
      status: tokenId % 3 === 0 ? "pending" : "verified",
      issued_at: isoOffset(issuedBase + 120),
      metadata: { framework: "TokenProof Issuance Compliance Engine" },
    },
    {
      proof_type: "reserve_attestation",
      proof_hash: shortHash(`reserve-${tokenId}`),
      version: 1,
      status: tokenId % 5 === 0 ? "pending" : "active",
      issued_at: isoOffset(issuedBase + 60),
      metadata: { provider: "Mock Reserve Oracle" },
    },
  ];
}

function getProofsForToken(tokenId: number): Proof[] {
  const store = getStore();
  const stored = store.proofsByToken[tokenId];
  return stored && stored.length > 0 ? stored : buildDefaultProofs(tokenId);
}

function buildDecision(tokenId: number, proofs: Proof[]): Decision {
  const pendingCount = proofs.filter((proof) => proof.status === "pending").length;
  const verifiedCount = proofs.filter((proof) => proof.status === "verified" || proof.status === "active").length;
  const status = pendingCount > 1 ? "conditional" : verifiedCount >= 3 ? "certified" : getBaseStatus(tokenId);
  return {
    status,
    reason_codes:
      status === "certified"
        ? ["issuer_authorized", "reserve_sufficient"]
        : status === "conditional"
          ? ["additional_evidence_required", "manual_policy_review"]
          : ["policy_violation_detected", "mint_blocked"],
    expires_at: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000).toISOString(),
    policy_packs: getPolicyPacks(tokenId),
    proof_snapshot: {
      token_id: tokenId,
      platform: "Anchorage Digital",
      product: "TokenProof",
      proof_types: proofs.map((proof) => proof.proof_type),
      proof_count: proofs.length,
    },
  };
}

function buildGovernedState(tokenId: number, decision: Decision, anchored = false): GovernedState {
  return {
    decision_status: decision.status,
    evaluated_at: new Date().toISOString(),
    policy_version: `tokenproof-policy-${(tokenId % 4) + 1}.0`,
    decision_engine_version: "tokenproof-frontend-mock-1.0.0",
    snapshot_hash: `0x${shortHash(`snapshot-${tokenId}-${decision.status}`).slice(0, 16)}`,
    anchor_status: anchored ? "anchored" : "pending",
    registry_app_id: 700000 + (tokenId % 10000),
    transaction_id: anchored ? `TP-AD-${shortHash(`tx-${tokenId}`).slice(0, 16).toUpperCase()}` : undefined,
  };
}

function buildOnChainRecord(tokenId: number, decision: Decision, anchored = false): OnChainRecord {
  return {
    anchor_status: anchored ? "anchored" : tokenId % 2 === 0 ? "pending" : "not_anchored",
    registry_app_id: 700000 + (tokenId % 10000),
    transaction_id: anchored ? `TP-AD-${shortHash(`record-${tokenId}`).slice(0, 16).toUpperCase()}` : undefined,
    onchain_decision: decision.status,
    timestamp: anchored ? new Date().toISOString() : undefined,
  };
}

function buildAttestation(tokenId: number, status: "minted" | "available" = "available"): Attestation {
  return {
    token_id: tokenId,
    asset_id: `ANCHORAGE-ASSET-${tokenId}`,
    network: "Anchorage Digital",
    issued_at: status === "minted" ? new Date().toISOString() : undefined,
    status,
  };
}

function buildCertificateRecord(tokenId: number, decision: Decision, governedState: GovernedState, onChain: OnChainRecord): CertificateRecord {
  return {
    certificate_id: `TP-AD-${String(tokenId).padStart(6, "0")}`,
    token_id: tokenId,
    asset_classification: tokenId % 2 === 0 ? "Tokenized Bond" : "Tokenized Fund Share",
    issuer_legal_name: tokenId % 2 === 0 ? "Anchorage Digital Treasury SPV" : "Anchorage Digital Markets Ltd.",
    issuer_registration_status: "Active — Verified",
    jurisdiction: tokenId % 2 === 0 ? "Switzerland" : "Singapore",
    decision_status: decision.status,
    policy_version: governedState.policy_version,
    decision_version: governedState.decision_engine_version,
    snapshot_hash: governedState.snapshot_hash,
    evaluated_at: governedState.evaluated_at,
    anchor_status: onChain.anchor_status,
    registry_app_id: onChain.registry_app_id,
    transaction_id: onChain.transaction_id,
    expires_at: decision.expires_at,
    proof_snapshot: decision.proof_snapshot,
  };
}

function ensureStateHistory(tokenId: number): GovernedState[] {
  const store = getStore();
  const existing = store.stateHistoryByToken[tokenId];
  if (existing && existing.length > 0) return existing;
  const proofs = getProofsForToken(tokenId);
  const decision = buildDecision(tokenId, proofs);
  const seeded = [buildGovernedState(tokenId, decision, false)];
  store.stateHistoryByToken[tokenId] = seeded;
  setStore(store);
  return seeded;
}

function ensureAnchorHistory(tokenId: number): OnChainRecord[] {
  const store = getStore();
  const existing = store.anchorHistoryByToken[tokenId];
  if (existing) return existing;
  const proofs = getProofsForToken(tokenId);
  const decision = buildDecision(tokenId, proofs);
  const seeded = tokenId % 2 === 0 ? [buildOnChainRecord(tokenId, decision, true)] : [];
  store.anchorHistoryByToken[tokenId] = seeded;
  setStore(store);
  return seeded;
}

function getLatestGovernedState(tokenId: number): GovernedState {
  const history = ensureStateHistory(tokenId);
  return history[history.length - 1];
}

function getLatestOnChainRecord(tokenId: number): OnChainRecord {
  const anchorHistory = ensureAnchorHistory(tokenId);
  if (anchorHistory.length > 0) return anchorHistory[anchorHistory.length - 1];
  const decision = buildDecision(tokenId, getProofsForToken(tokenId));
  return buildOnChainRecord(tokenId, decision, false);
}

function getCertificateForToken(tokenId: number): CertificateRecord {
  const store = getStore();
  const stored = store.certificateByToken[tokenId];
  if (stored) return stored;
  const proofs = getProofsForToken(tokenId);
  const decision = buildDecision(tokenId, proofs);
  const governedState = getLatestGovernedState(tokenId);
  const onChain = getLatestOnChainRecord(tokenId);
  const certificate = buildCertificateRecord(tokenId, decision, governedState, onChain);
  store.certificateByToken[tokenId] = certificate;
  setStore(store);
  return certificate;
}

function getAttestationForToken(tokenId: number): Attestation {
  const store = getStore();
  const stored = store.attestationByToken[tokenId];
  if (stored) return stored;
  const attestation = buildAttestation(tokenId, tokenId % 2 === 0 ? "minted" : "available");
  store.attestationByToken[tokenId] = attestation;
  setStore(store);
  return attestation;
}

function extractTokenIdFromCertificate(certificateId: string): number {
  const match = certificateId.match(/(\d{6})$/);
  if (match) return Number(match[1]);
  return 312769;
}

// ── API functions ──────────────────────────────────────

export const api = {
  getHealth: () => mockDelay<HealthResponse>({ status: "ok" }),

  createProof: async (
    data: { token_id: number; proof_type: string; proof_hash: string; metadata?: Record<string, unknown> },
    _apiKey?: string
  ) => {
    const store = getStore();
    const existing = getProofsForToken(data.token_id);
    const nextVersion = existing.filter((proof) => proof.proof_type === data.proof_type).length + 1;
    const nextProof: Proof = {
      proof_type: data.proof_type,
      proof_hash: data.proof_hash,
      version: nextVersion,
      status: "verified",
      issued_at: new Date().toISOString(),
      metadata: { ...(data.metadata || {}), source: "frontend_mock", platform: "Anchorage Digital", product: "TokenProof" },
    };
    store.proofsByToken[data.token_id] = [nextProof, ...existing];
    setStore(store);
    return mockDelay({ version: nextVersion });
  },

  getLatestProofs: (tokenId: number) => mockDelay(getProofsForToken(tokenId)),

  getProofHistory: (tokenId: number, proofType: string) =>
    mockDelay(getProofsForToken(tokenId).filter((proof) => proof.proof_type === proofType)),

  getDecision: async (tokenId: number) => mockDelay(buildDecision(tokenId, getProofsForToken(tokenId))),

  getProtocolStatus: async (tokenId: number): Promise<ProtocolStatus> => {
    const decision = buildDecision(tokenId, getProofsForToken(tokenId));
    return mockDelay({
      status: decision.status,
      last_evaluated: getLatestGovernedState(tokenId).evaluated_at,
      proofs: getProofsForToken(tokenId),
      sources: [
        { label: "Anchorage Execution Platform", status: "connected" },
        { label: "CompliLedger Enforcement Layer", status: "connected" },
        { label: "Issuer Evidence Vault", status: "connected" },
        { label: "Proof & Audit Layer", status: "connected" },
      ],
    });
  },

  getPassport: async (tokenId: number): Promise<PassportData> => {
    const decision = buildDecision(tokenId, getProofsForToken(tokenId));
    return mockDelay({
      token_id: tokenId,
      status: decision.status,
      policy_packs: decision.policy_packs,
      expires_at: decision.expires_at,
      last_evaluated: getLatestGovernedState(tokenId).evaluated_at,
      proofs: getProofsForToken(tokenId),
      attestation: getAttestationForToken(tokenId),
    });
  },

  verifyExplorer: async (query: string): Promise<PassportData> => {
    const tokenId = Number(query.replace(/\D/g, ""));
    if (Number.isNaN(tokenId) || tokenId <= 0) {
      throw new Error("Invalid token identifier");
    }
    return api.getPassport(tokenId);
  },

  getAttestation: async (tokenId: number) => mockDelay(getAttestationForToken(tokenId)),

  mintAttestation: async (tokenId: number, _apiKey?: string) => {
    const store = getStore();
    const attestation = buildAttestation(tokenId, "minted");
    store.attestationByToken[tokenId] = attestation;
    setStore(store);
    return mockDelay(attestation);
  },

  submitProof: (
    data: { token_id: number; proof_type: string; proof_hash: string; metadata?: Record<string, unknown> },
  ) => api.createProof(data),

  getProofs: (tokenId: number) => api.getLatestProofs(tokenId),

  anchorProof: async (_proofId: string, _apiKey?: string) => mockDelay(getLatestOnChainRecord(312769)),

  getOnChainState: async (tokenId: number) => mockDelay(getLatestOnChainRecord(tokenId)),

  evaluateGovernedState: async (tokenId: number, _apiKey?: string) => {
    const store = getStore();
    const decision = buildDecision(tokenId, getProofsForToken(tokenId));
    const nextState = buildGovernedState(tokenId, decision, false);
    const history = ensureStateHistory(tokenId);
    store.stateHistoryByToken[tokenId] = [...history, nextState];
    setStore(store);
    return mockDelay(nextState);
  },

  anchorGovernedState: async (tokenId: number, _apiKey?: string) => {
    const store = getStore();
    const decision = buildDecision(tokenId, getProofsForToken(tokenId));
    const record = buildOnChainRecord(tokenId, decision, true);
    const history = ensureAnchorHistory(tokenId);
    store.anchorHistoryByToken[tokenId] = [...history, record];
    const stateHistory = ensureStateHistory(tokenId);
    const latestState = stateHistory[stateHistory.length - 1];
    const anchoredState: GovernedState = {
      ...latestState,
      anchor_status: "anchored",
      registry_app_id: record.registry_app_id,
      transaction_id: record.transaction_id,
    };
    store.stateHistoryByToken[tokenId] = [...stateHistory.slice(0, -1), anchoredState];
    store.certificateByToken[tokenId] = buildCertificateRecord(tokenId, decision, anchoredState, record);
    setStore(store);
    return mockDelay(record);
  },

  getGovernedState: async (tokenId: number) => mockDelay(getLatestGovernedState(tokenId)),

  getStateHistory: async (tokenId: number) => mockDelay(ensureStateHistory(tokenId)),

  getAnchorHistory: async (tokenId: number) => mockDelay(ensureAnchorHistory(tokenId)),

  getCertificate: async (tokenId: number) => mockDelay(getCertificateForToken(tokenId)),

  getCertificateById: async (certificateId: string) => mockDelay(getCertificateForToken(extractTokenIdFromCertificate(certificateId))),
};
