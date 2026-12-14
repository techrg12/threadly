import { Controller, type FieldValues } from "react-hook-form";
import type { ControlledInputProps } from "../types/Form";
import CustomCheckBox from "./CustomCheckBox";

const ControlledCheckbox = <T extends FieldValues>({
  name,
  control,
  label,
  errors }:
  ControlledInputProps<T>) => {
  return (

    <label className="flex items-center gap-2 cursor-pointer group">
      <Controller
        name={name}
        control={control}
        render={({ field }) => (
          <CustomCheckBox
            {...field}
            checked={field.value as boolean}
            onChange={(e) => field.onChange(e.target.checked)}
            error={errors[name]?.message as string}
          />
        )}
      />
      {label &&
        <span className="text-sm font-medium text-neutral-600 group-hover:text-black transition-colors select-none">
          {label}
        </span>
      }
    </label>
  )
}

export default ControlledCheckbox;