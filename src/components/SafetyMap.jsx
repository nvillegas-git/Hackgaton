import React from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
// Importa los datos GeoJSON
import zonasSegurasData from '../assets/zonas_seg.json';

// Asegúrate de que este CSS esté cargado en algún lugar de tu proyecto
import 'leaflet/dist/leaflet.css';

// Coordenadas de ejemplo (Antofagasta, Chile)
const initialPosition = [-23.65, -70.4]; 

// Estilo para la capa GeoJSON
const geoJsonStyle = {
    fillColor: "green",
    weight: 2,
    opacity: 1,
    color: 'white',
    dashArray: '3',
    fillOpacity: 0.7
};

function SafetyMap() {
  return (
    // Es crucial que el MapContainer tenga una altura definida
    <MapContainer center={initialPosition} zoom={13} style={{ height: '300px', width: '100%' }}>
      
      {/* Tile Layer: Servidor de mapas. NOTA: Los tiles NO están cacheados por SW en esta config simple */}
      {/* Para un mapa 100% offline, se necesitaría un cacheo avanzado de tiles o usar un proveedor local */}
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
      />
      
      {/* Capa GeoJSON: Carga los datos offline de zonas seguras */}
      <GeoJSON 
        data={zonasSegurasData} 
        style={geoJsonStyle} 
        onEachFeature={(feature, layer) => {
          if (feature.properties && feature.properties.nombre) {
            layer.bindPopup(`Zona: ${feature.properties.nombre}<br>Elevación: ${feature.properties.elevacion_mts}m`);
          }
        }}
      />
    </MapContainer>
  );
}

export default SafetyMap;