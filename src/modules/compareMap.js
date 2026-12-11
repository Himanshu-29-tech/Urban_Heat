import L from 'leaflet';
import { DELHI_CENTER, EE_TILE_URL, SATELLITE_TILE_URL } from '../config.js';
import { makeHotspotLayer } from './hotspotLayer.js';

export function initCompareMap() {
  const mapBase = L.map('mapBase', {
    center: DELHI_CENTER,
    zoom: 10,
    zoomControl: true,
    attributionControl: false
  });
  L.tileLayer(SATELLITE_TILE_URL, { maxZoom: 19 }).addTo(mapBase);

  const mapThermal = L.map('mapThermal', {
    center: DELHI_CENTER,
    zoom: 10,
    zoomControl: false,
    attributionControl: false
  });
  L.tileLayer(SATELLITE_TILE_URL, { maxZoom: 19 }).addTo(mapThermal);

  const thermalLayer = L.tileLayer(EE_TILE_URL, { maxZoom: 19, opacity: 0.8 }).addTo(mapThermal);
  thermalLayer.on('tileerror', () => mapThermal.removeLayer(thermalLayer));

  makeHotspotLayer().addTo(mapThermal);

  // Dono maps ko sync karo (ek move kare toh doosra bhi move kare)
  let syncing = false;
  function linkMaps(a, b) {
    a.on('move zoom', () => {
      if (syncing) return;
      syncing = true;
      b.setView(a.getCenter(), a.getZoom(), { animate: false });
      syncing = false;
    });
  }
  linkMaps(mapBase, mapThermal);
  linkMaps(mapThermal, mapBase);

  setupDragHandle(mapBase, mapThermal);
  setupCoordReadout(mapBase);
}

function setupDragHandle(mapBase, mapThermal) {
  const compareWrap = document.getElementById('compareWrap');
  const mapClipOuter = document.getElementById('mapClipOuter');
  const mapThermalEl = document.getElementById('mapThermal');
  const handle = document.getElementById('compareHandle');
  let dragging = false;

  function sizeThermalMap() {
    const fullW = compareWrap.offsetWidth;
    mapThermalEl.style.width = fullW + 'px';
    mapThermalEl.style.height = compareWrap.offsetHeight + 'px';
    mapBase.invalidateSize();
    mapThermal.invalidateSize();
  }

  function setClip(pct) {
    const clamped = Math.max(5, Math.min(95, pct));
    mapClipOuter.style.width = clamped + '%';
    handle.style.left = clamped + '%';
  }

  function pctFromEvent(clientX) {
    const rect = compareWrap.getBoundingClientRect();
    return ((clientX - rect.left) / rect.width) * 100;
  }

  handle.addEventListener('mousedown', () => (dragging = true));
  window.addEventListener('mouseup', () => (dragging = false));
  window.addEventListener('mousemove', (e) => {
    if (!dragging) return;
    setClip(pctFromEvent(e.clientX));
  });

  handle.addEventListener('touchstart', () => (dragging = true), { passive: true });
  window.addEventListener('touchend', () => (dragging = false));
  window.addEventListener('touchmove', (e) => {
    if (!dragging) return;
    setClip(pctFromEvent(e.touches[0].clientX));
  }, { passive: true });

  window.addEventListener('resize', sizeThermalMap);
  setTimeout(() => {
    sizeThermalMap();
    setClip(50);
  }, 200);
}

function setupCoordReadout(mapBase) {
  const coordReadout = document.getElementById('coordReadout');
  mapBase.on('mousemove', (e) => {
    coordReadout.textContent = `N ${e.latlng.lat.toFixed(4)}, E ${e.latlng.lng.toFixed(4)}`;
  });
}