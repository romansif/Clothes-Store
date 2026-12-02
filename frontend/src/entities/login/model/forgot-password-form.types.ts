export interface SendCodeForm {
    name: string;
    emailOrPhone: string;
}

export interface SendCodeFormErrorMessages {
    name: string;
    emailOrPhone: string;
}

export interface VerifyCodeForm {
    otpCode: string
}

export interface VerifyCodeFormErrorMessage {
    otpCode: string
}

export interface ResetPasswordForm {
    password: "",
}

export interface ResetPasswordFormErrorMessage {
    password: "",
}