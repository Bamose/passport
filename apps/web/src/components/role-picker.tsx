import { Checkbox } from '@mesob/ui/components/checkbox';
import type { UserRole } from '@/lib/api-types';
import { ROLES, roleDescriptions, roleLabels } from '@/lib/management-labels';

type RolePickerProps = {
  value: UserRole[];
  disabled?: boolean;
  onChange: (roles: UserRole[]) => void;
};

export function RolePicker({ value, disabled, onChange }: RolePickerProps) {
  const toggle = (role: UserRole, checked: boolean) =>
    onChange(checked ? [...value, role] : value.filter((r) => r !== role));

  return (
    <fieldset className="flex flex-col gap-1" disabled={disabled}>
      <legend className="mb-2 text-sm font-medium">Roles</legend>
      {ROLES.map((role) => (
        <div
          className="flex items-start gap-3 rounded-lg border px-3 py-2.5 has-[[data-checked]]:border-primary/50 has-[[data-checked]]:bg-primary/5"
          key={role}
        >
          <Checkbox
            checked={value.includes(role)}
            className="mt-0.5"
            disabled={disabled}
            id={`role-${role}`}
            onCheckedChange={(checked) => toggle(role, checked === true)}
          />
          <label
            className="flex flex-1 cursor-pointer flex-col"
            htmlFor={`role-${role}`}
          >
            <span className="text-sm font-medium">{roleLabels[role]}</span>
            <span className="text-xs text-muted-foreground">
              {roleDescriptions[role]}
            </span>
          </label>
        </div>
      ))}
    </fieldset>
  );
}
