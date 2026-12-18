export { default as RegisterForm } from "./ui/RegisterForm.vue";

export type * from "./model/register-from.types";

export { useRegisterFormStore } from "./model/register.store";
export { registerPhoneInputVariants, registerSelectPhoneCode } from "./model/register-phone-input.variants";
export { registerSchema } from "./model/register-schemas";
export { signUp } from "./api/register";
