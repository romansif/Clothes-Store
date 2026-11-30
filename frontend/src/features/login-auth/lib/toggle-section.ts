import { clearLoginForm } from "@/features/login-auth";
import { showSignSection } from "@/features/login-auth";

export const toggleSignIn = () => {
  showSignSection.value.signIn = !showSignSection.value.signIn;

  clearLoginForm();
};
