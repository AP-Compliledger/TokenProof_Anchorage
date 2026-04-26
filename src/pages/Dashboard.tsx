import { useMode } from "@/contexts/ModeContext";
import { ProtocolDashboard } from "@/components/protocol/ProtocolDashboard";
import { DeveloperDashboard } from "@/components/developer/DeveloperDashboard";

export default function Dashboard() {
  const { mode } = useMode();
  return mode === "protocol" ? <ProtocolDashboard /> : <DeveloperDashboard />;
}
