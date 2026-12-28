export interface OtpInputProps {
    length?: number;
    errorMessage?: string;
    disabled?: boolean;
    autofocus?: boolean;
}

export type OtpInputEmits = {
    complete: [code: string];
};