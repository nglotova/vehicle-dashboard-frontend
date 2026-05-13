import type { LucideIcon } from "lucide-react";

interface Props {
    icon: LucideIcon;
    label: string;
    active: boolean;
}

export function IndicatorIcon({ icon: Icon, label, active }: Props) {
    return (
        <div className={`indicator ${active ? "indicator--active" : ""}`} aria-label={label} title={label}>
            <Icon size={36} strokeWidth={2.5} />
        </div>
    );
}
