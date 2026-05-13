import { Dashboard } from "./components/Dashboard";
import { useVehicleState } from "./hooks/useVehicleState";
import "./App.css";

function App() {
    const { state, error, setMotorSpeed, toggleCharging } = useVehicleState();

    if (error && !state) {
        return (
            <div className="app-error">
                <div>Failed to load vehicle state.</div>
                <code>{error}</code>
            </div>
        );
    }

    if (!state) {
        return <div className="app-loading">Loading…</div>;
    }

    return (
        <div className="app">
            <Dashboard
                state={state}
                onMotorSpeedChange={setMotorSpeed}
                onToggleCharging={toggleCharging}
            />
        </div>
    );
}

export default App;
