import { showPassword } from "@/shared/model";

export const togglePassword = () => {
  showPassword.value.password = !showPassword.value.password;
};
