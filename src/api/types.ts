export interface VehicleState {
    parkingBrake: boolean;
    checkEngine: boolean;
    motorStatus: boolean;
    batteryLow: boolean;
    powerConsumption: number;
    motorRpm: number;
    gearRatio: string;
    batteryPercentage: number;
    batteryTempCelsius: number;
    motorSpeedSetting: number;
    chargingButton: boolean;
}
