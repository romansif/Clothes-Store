import { computed } from "vue";
import error from "@/assets/icons/notification/error.svg";
import payment_success from "@/assets/icons/notification/payment-success.svg";
import success from "@/assets/icons/notification/success.svg";

import type { NotificationProps } from "@/shared/ui/notification";
import { notifyErrorMessages, notifyMessages, useNotifyStore } from "@/shared/ui/notification";

export const useBaseModals = () => {
  const store = useNotifyStore();

  const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

  const openNotify = async (props: NotificationProps) => {
    store.notify = true;
    store.notifyProps = { ...props };

    await delay(3000);

    store.notify = false;
    store.notifyProps = null;
  };

  const closeNotify = () => {
    store.notify = false;
    store.notifyProps = null;
  };

  const message = computed(() => {
    const props = store.notifyProps;
    if (!props) return null;

    const table = props.state === "error" ? notifyErrorMessages : notifyMessages;
    const base = table[props.variant];

    return {
      title: base.title,
      text: base.text,
      image,
    };
  });

  const image = computed(() => {
    const props = store.notifyProps;
    if (!props) return null;

    const notPayment = props.state === "error" ? error : success;

    const url = props.variant === "payment" ? payment_success : notPayment;

    return {
      url,
    };
  });

  return {
    message,
    image,
    openNotify,
    closeNotify,
  };
};
