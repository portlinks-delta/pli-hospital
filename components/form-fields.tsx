"use client";

import { useId } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type TextFieldProps = Omit<React.ComponentProps<"input">, "onChange"> & {
  label: string;
  onChange: (value: string) => void;
};

export function TextField({
  label,
  onChange,
  className,
  type = "text",
  ...props
}: TextFieldProps) {
  const id = useId();

  // Simple browser validation, no form library needed
  let pattern: string | undefined;
  let title: string | undefined;
  if (type === "tel") {
    pattern = "[0-9+ ]{7,15}";
    title = "Enter a valid phone number";
  } else if (type === "text" && props.required) {
    pattern = ".*\\S.*";
    title = "This field cannot be empty";
  }

  return (
    <div className={cn("grid content-start gap-1.5", className)}>
      <Label htmlFor={id}>
        {label}
        {props.required && <span className="text-destructive">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        pattern={pattern}
        title={title}
        onChange={(e) => onChange(e.target.value)}
        {...props}
      />
    </div>
  );
}

type SelectFieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  required?: boolean;
};

export function SelectField({
  label,
  value,
  onChange,
  options,
  placeholder = "Select",
  required,
}: SelectFieldProps) {
  const id = useId();

  return (
    <div className="grid content-start gap-1.5">
      <Label htmlFor={id}>
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      <Select value={value} onValueChange={onChange} required={required}>
        <SelectTrigger id={id} className="w-full">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
