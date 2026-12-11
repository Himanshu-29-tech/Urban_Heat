import L from 'leaflet';
import { DELHI_CENTER, EE_TILE_URL, SATELLITE_TILE_URL } from '../config.js';
import { makeHotspotLayer } from './hotspotLayer.js';

export function initHeroMap() {
  const heroMap = L.map('heroMap', {
    center: DELHI_CENTER,
    zoom: 10,
    zoomControl: false,
    attributionControl: false,
    scrollWheelZoom: false,
    dragging: !L.Browser.mobile,
    boxZoom: false,
    doubleClickZoom: false
  });

  L.tileLayer(SATELLITE_TILE_URL, { maxZoom: 19 }).addTo(heroMap);

  const heroThermal = L.tileLayer(EE_TILE_URL, { maxZoom: 19, opacity: 0.7 }).addTo(heroMap);
  heroThermal.on('tileerror', () => heroMap.removeLayer(heroThermal));

  makeHotspotLayer().addTo(heroMap);

  return heroMap;
}