import { Button } from '@mesob/ui/components/button';
import { IconCurrentLocation, IconMap } from '@tabler/icons-react';
import { useState } from 'react';
import { StatusPicker } from '@/components/status-picker';
import { TextField } from '@/components/text-field';
import { mapUrl, readPlace } from '@/lib/kiosk-area';

export type AreaForm = { on: 'on' | 'off'; place: string; radius: string };

const AREA_OPTIONS = [
  { value: 'off', label: 'Off, the phone works anywhere' },
  { value: 'on', label: 'On, the phone works only in this area' },
] as const;

type AreaFieldsProps = { value: AreaForm; onChange: (area: AreaForm) => void };

export function AreaFields({ value, onChange }: AreaFieldsProps) {
  const [problem, setProblem] = useState('');
  const place = readPlace(value.place);

  function useHere() {
    setProblem('');
    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        onChange({
          ...value,
          place: `${coords.latitude.toFixed(6)}, ${coords.longitude.toFixed(6)}`,
        }),
      () => setProblem('This computer did not share its location.'),
      { enableHighAccuracy: true, timeout: 15_000 },
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <StatusPicker
        id="kiosk-area"
        label="Area lock"
        onChange={(on) => onChange({ ...value, on })}
        options={AREA_OPTIONS}
        value={value.on}
      />
      {value.on === 'on' ? (
        <>
          <TextField
            hint="Latitude, longitude. In Google Maps, right-click the place and click the numbers to copy them."
            id="kiosk-place"
            label="Place"
            onChange={(event) =>
              onChange({ ...value, place: event.target.value })
            }
            placeholder="8.9779, 38.7993"
            required
            value={value.place}
          />
          <div className="flex flex-wrap gap-2">
            <Button onClick={useHere} size="sm" type="button" variant="outline">
              <IconCurrentLocation aria-hidden="true" size={16} />
              Use my location
            </Button>
            {place ? (
              <Button
                render={(props) => (
                  <a
                    {...props}
                    href={mapUrl(place)}
                    rel="noreferrer"
                    target="_blank"
                  />
                )}
                size="sm"
                variant="ghost"
              >
                <IconMap aria-hidden="true" size={16} />
                Check on a map
              </Button>
            ) : null}
          </div>
          {problem ? (
            <p className="text-sm text-destructive">{problem}</p>
          ) : null}
          <TextField
            hint="Use 200 or more. Phones are less exact inside buildings."
            id="kiosk-radius"
            label="Allowed distance in metres"
            max={50_000}
            min={50}
            onChange={(event) =>
              onChange({ ...value, radius: event.target.value })
            }
            required
            type="number"
            value={value.radius}
          />
        </>
      ) : null}
    </div>
  );
}
