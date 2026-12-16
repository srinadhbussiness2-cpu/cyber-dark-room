import { ShieldCheck, Crosshair, Bug, Network, Radar, Siren } from "lucide-react";
import type { IconName } from "@/lib/content/services";

const map = { shield: ShieldCheck, crosshair: Crosshair, bug: Bug, network: Network, radar: Radar, siren: Siren };

export function ServiceIcon({ name, className = "h-6 w-6" }: { name: IconName; className?: string }) {
  const Icon = map[name];
  return <Icon className={className} aria-hidden="true" />;
}
