import type { LucideIcon } from "lucide-react";

interface Props {
    icon: LucideIcon;
    value: string;
    unit: string;
}

export function StatTile({ icon: Icon, value, unit }: Props) {
    return (
        <div className="stat-tile">
            <Icon size={44} strokeWidth={2} className="stat-tile__icon" />
            <div className="stat-tile__value">{value}</div>
            <div className="stat-tile__unit">{unit}</div>
        </div>
    );
}
