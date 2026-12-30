import { Checkbox } from "@/components/ui/button/Checkbox";

interface CheckboxOptionProps {
  title: string;
  description?: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

export function CheckboxOption({
  title,
  description,
  checked,
  disabled,
  onChange,
}: CheckboxOptionProps) {
  return (
    <label className="flex cursor-pointer items-start gap-2">
      <Checkbox
        checked={checked}
        disabled={disabled}
        onChange={(event) => onChange(event.target.checked)}
        className="mt-1"
      />
      <div className="min-w-0">
        <p className="text-sm">{title}</p>
        {description && (
          <p className="truncate text-xs text-border">
            {description}
          </p>
        )}
      </div>
    </label>
  );
}