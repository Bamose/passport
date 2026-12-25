import type { KioskArea } from '../kiosks.schema';

type AreaColumns = {
  areaLat: number | null;
  areaLng: number | null;
  areaRadiusM: number | null;
};

export const toArea = (row: AreaColumns): KioskArea | null =>
  row.areaLat === null || row.areaLng === null || row.areaRadiusM === null
    ? null
    : { lat: row.areaLat, lng: row.areaLng, radiusM: row.areaRadiusM };

export const toAreaColumns = (area: KioskArea | null): AreaColumns => ({
  areaLat: area?.lat ?? null,
  areaLng: area?.lng ?? null,
  areaRadiusM: area?.radiusM ?? null,
});
