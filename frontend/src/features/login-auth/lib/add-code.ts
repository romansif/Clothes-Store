import { ref } from "vue";
import { verifyCodeForm } from "@/entities/login";
import { useVerifyCode } from "@/features/login-auth";

const otpCode = {
    length: 6,
    disabled: false
}

const inputs = ref<HTMLInputElement[]>([]);

export const addCode = () => {
    const { verifyCode } = useVerifyCode()


    const focusAt = (i: number) =>
        inputs.value[Math.max(0, Math.min(i, otpCode.length - 1))]?.focus();

    const setCode = (code: string) => {
        verifyCodeForm.value.otpCode = code.slice(0, code.length);

        if (verifyCodeForm.value.otpCode.length === code.length) {
            verifyCode();
        }
    };

    const onInput = (i: number, event: Event) => {
        const el = event.target as HTMLInputElement;
        const digit = el.value.replace(/\D/g, "").slice(-1);

        setCode(
            digit
                ? verifyCodeForm.value.otpCode.slice(0, i) + digit + verifyCodeForm.value.otpCode.slice(i + 1)
                : verifyCodeForm.value.otpCode.slice(0, i) + verifyCodeForm.value.otpCode.slice(i + 1)
        );

        el.value = digit;
        if (digit) focusAt(i + 1);
    };

    const onKeydown = (i: number, event: KeyboardEvent) => {
        if (event.key === "Backspace" && !verifyCodeForm.value.otpCode[i] && i > 0) {
            event.preventDefault();
            setCode(verifyCodeForm.value.otpCode.slice(0, i - 1) + verifyCodeForm.value.otpCode.slice(i));
            focusAt(i - 1);
        }

        if (["ArrowLeft", "ArrowRight"].includes(event.key)) {
            event.preventDefault();
            focusAt(i + (event.key === "ArrowRight" ? 1 : -1));
        }
    };

    const onFocus = (i: number) => {
        const target = Math.min(i, verifyCodeForm.value.otpCode.length);
        if (target !== i) return focusAt(target);
        inputs.value[i]?.select();
    };

    const onPaste = (event: ClipboardEvent) => {
        const code = event.clipboardData?.getData("text")
            .replace(/\D/g, "")
            .slice(0, otpCode.length);

        if (!code) return;

        setCode(code);
        focusAt(code.length);
    };

    return {
        otpCode,
        inputs,
        onInput,
        onFocus,
        onKeydown,
        onPaste,
        focusAt
    }
}