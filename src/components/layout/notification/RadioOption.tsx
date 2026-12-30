import { Radio } from "@/components/ui/button/Radio";

interface RadioOptionProps {
  name: string;
  title: string;
  checked: boolean;
  onChange: () => void;
}

export function RadioOption({ name, title, checked, onChange }: RadioOptionProps) {
  return (
    <label className="flex cursor-pointer items-center gap-2">
      <Radio name={name} checked={checked} onChange={onChange} />
      <span className="text-sm">{title}</span>
    </label>
  );
}