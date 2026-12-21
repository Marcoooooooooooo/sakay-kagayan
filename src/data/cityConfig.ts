import type { CityConfig } from '../types';

export const cityConfig: CityConfig = {
  id: 'cdo',
  name: 'Cagayan de Oro',
  province: 'Misamis Oriental',
  center: [124.645, 8.481],
  defaultZoom: 12.8,
  defaultPitch: 55,
  defaultBearing: -15,
  maxBounds: [
    [124.38, 8.32],
    [124.82, 8.66],
  ],
  tileStyleUrl: 'https://tiles.openfreemap.org/styles/liberty',
};
