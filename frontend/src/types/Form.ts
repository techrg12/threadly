import type { Control, FieldErrors, FieldValues, Path } from "react-hook-form";

export interface FormValues {
  email: string;
}

export interface CreateAccountFormValues {
  first_name: string,
  last_name: string,
  email: string,
  password: string,
  confirm_password: string,
  accept_terms: boolean
}

export interface LoginFormValues {
  email: string,
  password: string,
  remember_me?: boolean
}

export interface ControlledInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  type?: string;
  placeholder?: string;
  errors: FieldErrors<T>;
  label?: string;
}

export interface ForgotPasswordFormValues {
  email: string
}
