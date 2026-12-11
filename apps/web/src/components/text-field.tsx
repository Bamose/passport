import { Input } from '@mesob/ui/components/input';
import { Label } from '@mesob/ui/components/label';
import type { ComponentProps } from 'react';

type TextFieldProps = ComponentProps<typeof Input> & {
  id: string;
  label: string;
  hint?: string;
};

export function TextField({ id, label, hint, ...props }: TextFieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} {...props} />
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}
