import type { VehicleState } from "./types";

const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8080";

async function request<T>(path: string, init?: RequestInit): Promise<T> {
    const response = await fetch(`${BASE_URL}${path}`, {
        headers: { "Content-Type": "application/json" },
        ...init,
    });
    if (!response.ok) {
        throw new Error(`${init?.method ?? "GET"} ${path} failed: ${response.status}`);
    }
    return response.json() as Promise<T>;
}

export const api = {
    getState: () => request<VehicleState>("/api/state"),
    setMotorSpeed: (motorSpeedSetting: number) =>
        request<VehicleState>("/api/state/motor-speed", {
            method: "PATCH",
            body: JSON.stringify({ motorSpeedSetting }),
        }),
    toggleChargingButton: () =>
        request<VehicleState>("/api/state/charging-button", { method: "PATCH" }),
};
