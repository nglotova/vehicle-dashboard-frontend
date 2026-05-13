interface Props {
    value: number;
    min: number;
    max: number;
    unit: string;
    ticks: number[];
}

const ARC_START_DEG = 135;
const ARC_END_DEG = 405;
const ARC_SWEEP = ARC_END_DEG - ARC_START_DEG;
const RADIUS = 90;
const CX = 110;
const CY = 110;

function polar(angleDeg: number, radius: number) {
    const rad = (angleDeg * Math.PI) / 180;
    return { x: CX + Math.cos(rad) * radius, y: CY + Math.sin(rad) * radius };
}

function valueToAngle(value: number, min: number, max: number) {
    const clamped = Math.max(min, Math.min(max, value));
    const t = (clamped - min) / (max - min);
    return ARC_START_DEG + t * ARC_SWEEP;
}

export function Gauge({ value, min, max, unit, ticks }: Props) {
    const needleAngle = valueToAngle(value, min, max);
    const needleTip = polar(needleAngle, RADIUS - 12);

    return (
        <div className="gauge">
            <svg viewBox="0 0 220 220" className="gauge__svg">
                <circle cx={CX} cy={CY} r={RADIUS + 8} className="gauge__bezel" />
                <path
                    d={describeArc(RADIUS, ARC_START_DEG, ARC_END_DEG)}
                    className="gauge__track"
                    fill="none"
                />
                {ticks.map((tick) => {
                    const angle = valueToAngle(tick, min, max);
                    const inner = polar(angle, RADIUS - 4);
                    const outer = polar(angle, RADIUS + 4);
                    const labelPos = polar(angle, RADIUS - 18);
                    return (
                        <g key={tick}>
                            <line
                                x1={inner.x}
                                y1={inner.y}
                                x2={outer.x}
                                y2={outer.y}
                                className="gauge__tick"
                            />
                            <text x={labelPos.x} y={labelPos.y} className="gauge__tick-label">
                                {tick}
                            </text>
                        </g>
                    );
                })}
                <line
                    x1={CX}
                    y1={CY}
                    x2={needleTip.x}
                    y2={needleTip.y}
                    className="gauge__needle"
                />
                <circle cx={CX} cy={CY} r={6} className="gauge__hub" />
            </svg>
            <div className="gauge__readout">
                <div className="gauge__value">{value}</div>
                <div className="gauge__unit">{unit}</div>
            </div>
        </div>
    );
}

function describeArc(r: number, startDeg: number, endDeg: number) {
    const start = polar(startDeg, r);
    const end = polar(endDeg, r);
    const large = endDeg - startDeg <= 180 ? 0 : 1;
    return `M ${start.x} ${start.y} A ${r} ${r} 0 ${large} 1 ${end.x} ${end.y}`;
}
