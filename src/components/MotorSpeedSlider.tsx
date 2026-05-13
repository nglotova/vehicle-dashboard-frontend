interface Props {
    value: number;
    onChange: (next: number) => void;
}

const STEPS = [
    { value: 0, label: "OFF" },
    { value: 1, label: "1" },
    { value: 2, label: "2" },
    { value: 3, label: "3" },
    { value: 4, label: "4" },
];

export function MotorSpeedSlider({ value, onChange }: Props) {
    return (
        <div className="motor-speed">
            <div className="motor-speed__label">MOTOR SPEED SETTING</div>
            <div className="motor-speed__steps">
                {STEPS.map((step) => (
                    <button
                        key={step.value}
                        type="button"
                        className={`motor-speed__step ${value === step.value ? "motor-speed__step--active" : ""}`}
                        onClick={() => onChange(step.value)}
                    >
                        <span className="motor-speed__step-dot" aria-hidden />
                        <span className="motor-speed__step-text">{step.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
