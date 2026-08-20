import { ShieldCheck, Award, BadgeCheck, Lock } from "lucide-react";

const ITEMS = [
  { icon: ShieldCheck, label: "DPDP compliant" },
  { icon: Award, label: "DCI registered practice" },
  { icon: BadgeCheck, label: "Invisalign Diamond+ Provider" },
  { icon: Lock, label: "Secure online booking" },
];

export function TrustBar() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-muted-foreground">
      {ITEMS.map((it) => (
        <span key={it.label} className="flex items-center gap-2">
          <it.icon className="w-3.5 h-3.5 text-primary" />
          {it.label}
        </span>
      ))}
    </div>
  );
}