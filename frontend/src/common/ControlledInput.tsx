import { Controller, type FieldValues, type Path, type Control, type FieldErrors } from "react-hook-form";
import CustomInput from "./CustomInput";

interface ControlledInputProps<T extends FieldValues> {
	name: Path<T>;
	control: Control<T>;
	type: string;
	placeholder: string;
	errors: FieldErrors<T>;
	label?: string;
}

const ControlledInput = <T extends FieldValues>({
	name,
	control,
	label,
	type,
	placeholder,
	errors
}: ControlledInputProps<T>) => {

	return (
		<>
			{label &&
				<label className="text-sm font-semibold text-neutral-800 mb-2 block px-1">
					{label}
				</label>}
			<Controller
				name={name}
				control={control}
				render={({ field }) => (
					<CustomInput
						{...field}
						value={field.value as string}
						type={type}
						placeholder={placeholder}
						className="w-full px-5 py-3.5 bg-surface border-0 rounded-full text-black placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black transition-all duration-200 text-sm"
						error={errors[name]?.message as string}
					/>
				)}
			/>
		</>
	)
}

export default ControlledInput