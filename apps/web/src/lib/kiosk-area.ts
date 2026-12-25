import type { Kiosk } from './api-types';

type Area = NonNullable<Kiosk['area']>;

const NUMBER = String.raw`(-?\d{1,3}(?:\.\d+)?)`;
const PLACE = new RegExp(`^\\s*${NUMBER}\\s*[,\\s]\\s*${NUMBER}\\s*$`);

export function readPlace(text: string): Omit<Area, 'radiusM'> | null {
  const [, lat, lng] = (PLACE.exec(text) ?? []).map(Number);
  if (lat === undefined || lng === undefined) {
    return null;
  }
  return Math.abs(lat) <= 90 && Math.abs(lng) <= 180 ? { lat, lng } : null;
}

export const placeText = (area: Area | null) =>
  area ? `${area.lat}, ${area.lng}` : '';

export const mapUrl = ({ lat, lng }: Omit<Area, 'radiusM'>) =>
  `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=17/${lat}/${lng}`;

export const distanceText = (meters: number) =>
  meters < 1000 ? `${meters} m` : `${(meters / 1000).toFixed(1)} km`;

const locationText: Record<Kiosk['locationState'], string> = {
  off: 'Waiting for the phone',
  inside: 'Inside the area',
  outside: 'Outside the area',
  searching: 'Location not found yet',
  denied: 'Location not allowed on the phone',
  disabled: 'Location is off on the phone',
  fake: 'Fake location on the phone',
};

export function areaText({ area, locationState, distanceM }: Kiosk) {
  if (!area) {
    return 'Anywhere';
  }
  const text = locationText[locationState];
  return locationState === 'outside' && distanceM !== null
    ? `${text}, ${distanceText(distanceM)} away`
    : text;
}

export const areaBlocks = ({ area, locationState }: Kiosk) =>
  area !== null && locationState !== 'inside' && locationState !== 'off';
