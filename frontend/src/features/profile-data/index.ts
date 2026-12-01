export { default as ProfileDataModal } from "./ui/ProfileDataModal.vue";
export { default as UpdateProfileForm } from "../profile-data/ui/UpdateProfileForm.vue";

export type * from "./model/user-update.types";
export type * from "./model/profile-phone.types";

export { PROFILE_FORM_PHONE_INPUT_CLASS, PROFILE_FORM_SELECT_PHONE_CODE_CLASS } from "./model/profile-phone.variants";
export {
    updateUserEmailSchema,
    updateUserNameSchema,
    updateUserPasswordSchema,
    updateUserPhoneSchema,
    updateUserSurNameSchema,
} from "./model/user-update-schemas";
export { useTogglePassword } from "./lib/toggle-password";
export {
    useEditUserEmail,
    useEditUserName,
    useEditUserPassword,
    useEditUserPhone,
    useEditUserSurName,
} from "./lib/use-edit-user-data";
export { useBaseEditUser } from "./api/update-profile";
