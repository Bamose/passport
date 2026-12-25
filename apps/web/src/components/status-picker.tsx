import { Label } from '@mesob/ui/components/label';
import {
  NativeSelect,
  NativeSelectOption,
} from '@mesob/ui/components/native-select';

type StatusPickerProps<T extends string> = {
  id: string;
  label?: string;
  value: T;
  options: readonly { value: T; label: string }[];
  disabled?: boolean;
  onChange: (value: T) => void;
};

export function StatusPicker<T extends string>({
  id,
  label = 'Status',
  value,
  options,
  disabled,
  onChange,
}: StatusPickerProps<T>) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <NativeSelect
        disabled={disabled}
        id={id}
        onChange={(event) => onChange(event.target.value as T)}
        value={value}
      >
        {options.map((option) => (
          <NativeSelectOption key={option.value} value={option.value}>
            {option.label}
          </NativeSelectOption>
        ))}
      </NativeSelect>
    </div>
  );
}
