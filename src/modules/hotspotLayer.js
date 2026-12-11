import L from 'leaflet';
import hotspotData from '../data/hotspots.json';

function tempColor(t) {
  if (t < 41) return '#f2c14e';
  if (t < 43) return '#e8622c';
  return '#c81e3a';
}

export function makeHotspotLayer() {
  return L.geoJSON(hotspotData, {
    pointToLayer: (feature, latlng) =>
      L.circleMarker(latlng, {
        radius: 4,
        fillColor: tempColor(feature.properties.temperature),
        color: 'rgba(255,255,255,0.6)',
        weight: 1,
        fillOpacity: 0.9
      }),
    onEachFeature: (feature, layer) =>
      layer.bindPopup(`<strong>${feature.properties.temperature.toFixed(1)}°C</strong>`)
  });
}