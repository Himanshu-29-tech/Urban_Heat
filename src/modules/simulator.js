import { HOTSPOT_TEMP, VALIDATED_PCT, VALIDATED_COOLING } from '../config.js';

function coolingForPct(pct) {
  if (pct <= 0) return 0;
  return VALIDATED_COOLING * Math.sqrt(pct / VALIDATED_PCT);
}

export function initSimulator() {
  const slider = document.getElementById('vegSlider');
  const vegPctLabel = document.getElementById('vegPctLabel');
  const tempBefore = document.getElementById('tempBefore');
  const tempAfter = document.getElementById('tempAfter');
  const coolingDelta = document.getElementById('coolingDelta');

  function update() {
    const pct = parseInt(slider.value, 10);
    const cooling = coolingForPct(pct);
    const newTemp = HOTSPOT_TEMP - cooling;

    vegPctLabel.textContent = pct;
    tempBefore.textContent = HOTSPOT_TEMP.toFixed(1) + '°C';
    tempAfter.textContent = newTemp.toFixed(1) + '°C';
    coolingDelta.textContent = '\u2212' + cooling.toFixed(2) + '°C';
  }

  slider.addEventListener('input', update);
  update();
}