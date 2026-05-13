import { Plug } from "lucide-react";

interface Props {
    active: boolean;
    onClick: () => void;
}

export function ChargingButton({ active, onClick }: Props) {
    return (
        <button
            type="button"
            className={`charging-button ${active ? "charging-button--active" : ""}`}
            onClick={onClick}
            aria-pressed={active}
            aria-label="Toggle charging"
        >
            <Plug size={36} strokeWidth={2} />
        </button>
    );
}
