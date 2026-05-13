import {
    BatteryCharging,
    BatteryLow,
    BatteryWarning,
    Cog,
    Gauge as GaugeIcon,
    LayoutGrid,
    ParkingMeter,
    Settings,
    Thermometer,
    Wrench,
    Zap,
} from "lucide-react";
import type { VehicleState } from "../api/types";
import { ChargingButton } from "./ChargingButton";
import { Gauge } from "./Gauge";
import { IndicatorIcon } from "./IndicatorIcon";
import { MotorSpeedSlider } from "./MotorSpeedSlider";
import { StatTile } from "./StatTile";

interface Props {
    state: VehicleState;
    onMotorSpeedChange: (next: number) => void;
    onToggleCharging: () => void;
}

export function Dashboard({ state, onMotorSpeedChange, onToggleCharging }: Props) {
    return (
        <div className="dashboard">
            <section className="dashboard__indicators">
                <IndicatorIcon icon={ParkingMeter} label="Parking brake" active={state.parkingBrake} />
                <IndicatorIcon icon={Wrench} label="Check engine" active={state.checkEngine} />
                <IndicatorIcon icon={Zap} label="Motor status" active={state.motorStatus} />
                <IndicatorIcon icon={BatteryWarning} label="Battery low" active={state.batteryLow} />
            </section>

            <section className="dashboard__gauges">
                <Gauge
                    value={state.powerConsumption}
                    min={-1000}
                    max={1000}
                    unit="kW"
                    ticks={[-1000, -750, -500, -250, 0, 250, 500, 750, 1000]}
                />
                <Gauge
                    value={state.motorRpm}
                    min={0}
                    max={800}
                    unit="RPM"
                    ticks={[0, 100, 200, 300, 400, 500, 600, 700, 800]}
                />
            </section>

            <section className="dashboard__middle">
                <StatTile icon={Cog} value={state.gearRatio} unit="" />
                <StatTile icon={BatteryLow} value={String(state.batteryPercentage)} unit="%" />
                <StatTile icon={Thermometer} value={String(state.batteryTempCelsius)} unit="°C" />
                <StatTile icon={GaugeIcon} value={state.motorRpm.toFixed(1)} unit="RPM" />
                <MotorSpeedSlider value={state.motorSpeedSetting} onChange={onMotorSpeedChange} />
            </section>

            <section className="dashboard__bottom">
                <button type="button" className="decorative-button" disabled aria-label="Gear">
                    <Cog size={32} strokeWidth={2} />
                </button>
                <button type="button" className="decorative-button" disabled aria-label="Battery">
                    <BatteryCharging size={32} strokeWidth={2} />
                </button>
                <button type="button" className="decorative-button" disabled aria-label="Temperature">
                    <Thermometer size={32} strokeWidth={2} />
                </button>
                <button type="button" className="decorative-button" disabled aria-label="View menu">
                    <LayoutGrid size={32} strokeWidth={2} />
                </button>
                <button type="button" className="decorative-button" disabled aria-label="Settings">
                    <Settings size={32} strokeWidth={2} />
                </button>
                <ChargingButton active={state.chargingButton} onClick={onToggleCharging} />
            </section>
        </div>
    );
}
