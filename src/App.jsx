import React, { useState } from 'react';
import SistemaAlerta from './components/SistemaAlerta';
import SafetyMap from './components/SafetyMap';
import './index.css'; // Importa el CSS tradicional

function App() {
    // Almacena la ubicación del usuario y el resultado del riesgo para pasárselo al mapa
    const [userLocation, setUserLocation] = useState(null);

    const handleRiesgoCalculado = (data) => {
        setUserLocation(data);
    };

    return (
        // Contenedor principal sin clases de Tailwind
        <div style={{ minHeight: '100vh', paddingBottom: '48px', backgroundColor: '#f4f4f4' }}> 
            <SistemaAlerta onRiesgoCalculado={handleRiesgoCalculado} />
            <SafetyMap userPosition={userLocation} />
        </div>
    );
}

export default App;