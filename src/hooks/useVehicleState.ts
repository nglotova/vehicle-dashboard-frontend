import { useEffect, useRef, useState } from "react";
import { api } from "../api/client";
import type { VehicleState } from "../api/types";

const POLL_INTERVAL_MS = 1000;

export function useVehicleState() {
    const [state, setState] = useState<VehicleState | null>(null);
    const [error, setError] = useState<string | null>(null);
    const isMounted = useRef(true);

    useEffect(() => {
        isMounted.current = true;
        let timer: number | undefined;

        const poll = async () => {
            try {
                const next = await api.getState();
                if (isMounted.current) {
                    setState(next);
                    setError(null);
                }
            } catch (e) {
                if (isMounted.current) setError(e instanceof Error ? e.message : String(e));
            } finally {
                if (isMounted.current) {
                    timer = window.setTimeout(poll, POLL_INTERVAL_MS);
                }
            }
        };

        poll();

        return () => {
            isMounted.current = false;
            if (timer !== undefined) window.clearTimeout(timer);
        };
    }, []);

    const setMotorSpeed = async (setting: number) => {
        const next = await api.setMotorSpeed(setting);
        setState(next);
    };

    const toggleCharging = async () => {
        const next = await api.toggleChargingButton();
        setState(next);
    };

    return { state, error, setMotorSpeed, toggleCharging };
}
