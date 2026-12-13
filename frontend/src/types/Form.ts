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