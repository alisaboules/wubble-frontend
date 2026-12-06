import { cn } from "@/utils/cn";
import type { TextareaHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";

interface Props extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
  registration: UseFormRegisterReturn;
}

export function Textarea({ error, label, registration, ...props }: Props) {
  return (
    <div className="mb-4">
      <label>
        <span className="block text-foreground font-normal mb-2">
          {label}
        </span>

        <textarea
          className={cn(
            "w-full resize-none min-h-20 py-2 px-2 border border-border bg-background rounded-2xl shadow-sm transition-colors focus:outline-none focus:ring-0 focus:border-border hover:border-gpurple/80 focus-visible:border-gpurple/80",
            error && "border-red-500"
          )}
          {...registration}
          {...props}
        />
      </label>

      {error && (
        <p className="text-red-500 text-sm mt-1">{error}</p>
      )}
    </div>
  );
}