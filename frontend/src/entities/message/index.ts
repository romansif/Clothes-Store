export { default as Message } from "./ui/Message.vue";

export type * from "./model/message.types";

export { messageBody, messageLi, messageTime, messageBodyVariant, messageSide } from "./model/message.variants";
export { useMessage } from "./lib/use-message";
