import { nextTick, type Ref } from "vue";

interface AddCodeOptions {
    inputs: Ref<HTMLInputElement[]>;
    model: Ref<string>;
    length: () => number;
    onComplete: (code: string) => void;
}

export const addCode = ({ inputs, model, length, onComplete }: AddCodeOptions) => {
    const focusAt = async (i: number) => {
        await nextTick();
        inputs.value[Math.max(0, Math.min(i, length() - 1))]?.focus();
    };

    const setCode = (value: string) => {
        const code = value.slice(0, length());
        model.value = code;

        if (code.length === length()) onComplete(code);
    };

    const onInput = (i: number, event: Event) => {
        const el = event.target as HTMLInputElement;
        const digits = el.value.replace(/\D/g, "");

        if (digits.length >= length()) {
            el.value = digits[i] ?? "";
            setCode(digits);
            focusAt(length() - 1);
            return;
        }

        const digit =
            digits.length === 2 && digits[1] === model.value[i] ? digits.charAt(0) : digits.slice(-1);

        if (el.value && !digit) {
            el.value = model.value[i] ?? "";
            el.select();
            return;
        }

        el.value = digit;
        setCode(model.value.slice(0, i) + digit + model.value.slice(i + 1));

        if (!digit) return;

        if (i < length() - 1) focusAt(i + 1);
        else el.select();
    };

    const onKeydown = (i: number, event: KeyboardEvent) => {
        if (event.key === "Backspace" && !model.value[i] && i > 0) {
            event.preventDefault();
            setCode(model.value.slice(0, i - 1) + model.value.slice(i));
            focusAt(i - 1);
        }

        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            focusAt(i + (event.key === "ArrowRight" ? 1 : -1));
        }
    };

    const onFocus = (i: number) => {
        const target = Math.min(i, model.value.length);
        if (target !== i) inputs.value[target]?.focus();
        else inputs.value[i]?.select();
    };

    const onPaste = (event: ClipboardEvent) => {
        const code = event.clipboardData?.getData("text").replace(/\D/g, "").slice(0, length());

        if (!code) return;

        setCode(code);
        focusAt(code.length);
    };

    return {
        onInput,
        onFocus,
        onKeydown,
        onPaste,
        focusAt,
    };
};