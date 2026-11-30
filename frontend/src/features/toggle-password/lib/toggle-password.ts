import { showPassword } from "@/features/toggle-password";

export const togglePassword = () => {
  showPassword.value.password = !showPassword.value.password;
};
