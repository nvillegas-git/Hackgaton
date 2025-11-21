import React, { useEffect } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import SafetyMap from './components/SafetyMap';
import './App.css'; // Importa los estilos CSS

// --- Registro del Service Worker ---
const registerServiceWorker = () => {
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // El path '/sw.js' es relativo a la raíz del sitio, asumiendo que sw.js está en la carpeta public
            navigator.serviceWorker.register('/sw.js')
                .then(registration => console.log('Service Worker registrado con éxito:', registration.scope))
                .catch(error => console.error('Fallo el registro del Service Worker:', error));
        });
    }
};

// Definición de los ítems del checklist con sus claves y etiquetas
const CHECKLIST_ITEMS = [
    { key: 'recognizeSignal', label: 'Reconocer Señales (Sismo fuerte, Retiro del Mar, Ruidos extraños).' },
    { key: 'kitReady', label: 'Tener Kit de Emergencia listo (Agua, radio, linterna, botiquín).' },
    { key: 'turnOffUtilities', label: 'Cortar el suministro de gas y electricidad.' },
    { key: 'evacuateImmediately', label: 'Evacuar inmediatamente a la zona segura más cercana (a pie).' },
    { key: 'contactFamily', label: 'Comunicarse con familiares en el punto de encuentro definido.' },
];

const initialChecklist = CHECKLIST_ITEMS.reduce((acc, item) => {
    acc[item.key] = false;
    return acc;
}, {});


function App() {
    // 1. Estado persistente para todo el checklist
    const [checklistState, setChecklistState] = useLocalStorage('emergencyChecklist', initialChecklist);

    // 2. Registra el Service Worker al montar el componente
    useEffect(() => {
        registerServiceWorker();
    }, []);

    // 3. Maneja el cambio de estado de un checkbox
    const handleCheckChange = (key) => {
        setChecklistState(prev => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    return (
        <div>
            <header className="app-header">
                <h1>🚨 Alerta Costera PWA</h1>
                <p>Tu checklist de emergencia offline y mapa de seguridad.</p>
            </header>

            {/* 1. CHECKLIST */}
            <div className="card">
                <h2>✔️ Checklist de Evacuación</h2>
                {CHECKLIST_ITEMS.map(item => (
                    <div key={item.key} className="checklist-item">
                        <input
                            type="checkbox"
                            id={item.key}
                            checked={checklistState[item.key]}
                            onChange={() => handleCheckChange(item.key)}
                        />
                        <label htmlFor={item.key}>{item.label}</label>
                    </div>
                ))}
                <small>El estado de tu checklist se guarda automáticamente en tu dispositivo (offline).</small>
            </div>

            {/* 2. NÚMEROS DE EMERGENCIA */}
            <div className="card">
                <h2>📞 Números de Emergencia</h2>
                <p>Toca para llamar inmediatamente. La red puede no estar disponible durante la emergencia, pero tenlos a mano.</p>
                <a href="tel:133" className="emergency-number">Policía (Carabineros): 133</a>
                <a href="tel:132" className="emergency-number">Bomberos: 132</a>
                <a href="tel:137" className="emergency-number">Autoridad Marítima: 137</a>
            </div>

            {/* 3. MAPA DE ZONAS SEGURAS */}
            <div className="card">
                <h2>🗺️ Mapa de Zonas Seguras (GeoJSON Offline)</h2>
                <div className="map-container">
                    <SafetyMap />
                </div>
                <small>El mapa base (tiles) requiere conexión, pero las Zonas Seguras (GeoJSON) están precargadas.</small>
            </div>
        </div>
    );
}

export default App;