import { computed } from "vue";
import { useI18n } from "vue-i18n"
import type { User } from "@/shared/model";

import role_icon from "@/assets/icons/profile/role.svg";
import company_icon from "@/assets/icons/profile/company.svg";
import name_icon from "@/assets/icons/profile/name.svg";
import email_icon from "@/assets/icons/profile/email.svg";
import phone_icon from "@/assets/icons/profile/phone.svg";

export const confidentialData = (user: User | undefined) => {
    const { t } = useI18n()

    const items = computed(() => [
        {
            key: "role",
            icon: role_icon,
            label: t("profile.role"),
            value: user?.role,
        },
        user?.role === "Seller"
            ? {
                key: "company",
                icon: company_icon,
                label: t("profile.company"),
                value: t("brand.name"),
            }
            : {
                key: "name",
                icon: name_icon,
                label: t("profile.name"),
                value: [user?.name, user?.surName].filter(Boolean).join(" "),
            },
        {
            key: "email",
            icon: email_icon,
            label: t("profile.email"),
            value: user?.email,
            empty: t("profile.emailNotProvided"),
        },
        {
            key: "phone",
            icon: phone_icon,
            label: t("profile.phone"),
            value: user?.phone,
            empty: t("profile.phoneNotProvided"),
        },
    ]);

    return {
        items
    }
}