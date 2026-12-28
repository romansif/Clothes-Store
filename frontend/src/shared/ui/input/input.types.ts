export type InputVariant = "auth" | "createProduct" | "confidentialityData" | "otpPayment" | "editAddress" | "editCard" | "forgotPassword";

export interface InputProps {
  variant?: InputVariant;
  maxLength?: number;
  errorMessage?: string;
}
