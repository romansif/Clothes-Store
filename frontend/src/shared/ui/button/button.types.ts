// СТАРЫЕ готовые варианты. Оставлены, пока кнопки не перенесены на tone/size.
// Когда перенесёте всё, удалите этот тип и BUTTON_VARIANT_CLASSES.
export type ButtonVariant =
  | "login"
  | "register"
  | "changeRegister"
  | "useProduct"
  | "addToCart"
  | "addToOrder"
  | "checkOut"
  | "profileForm"
  | "toggleAvatar"
  | "useOrder"
  | "replaceAndReview"
  | "outOfStack"
  | "exitClose"
  | "cancel"
  | "confirm"
  | "refresh"
  | "stackInfo"
  | "loadReviews"
  | "profileMenu"
  | "reload"
  | "catalog"
  | "paymentSuccess"
  | "viewMyOrders"
  | "closeNotify"
  | "useItemOrder"
  | "acceptStatus"
  | "sellerItemDetails"
  | "editAddress&Card"
  | "nearField"
  | "socialMedia"
  | "sendCode"
  | "forgotPassword"
  | "backToSignIn"
  | "useSendMessage";

// НОВОЕ: цвет кнопки
export type ButtonTone =
  | "ink" // чёрная, при наведении белая
  | "white" // белая
  | "inkOutline" // рамка серая, при наведении чёрная
  | "soft" // светлая рамка, при наведении винная
  | "link" // серый текст без фона
  | "wine" // винная
  | "wineOutline" // винная рамка
  | "gold" // золотая
  | "info" // полупрозрачная рамка (на чёрном фоне)
  | "danger" // красная
  | "success" // зелёная
  | "plain"; // без стилей цвета

// НОВОЕ: размер (внутренние отступы и шрифт)
export type ButtonSize = "none" | "sm" | "md" | "lg";

export interface ButtonProps {
  name?: string;
  type?: "button" | "submit" | "reset";
  tone?: ButtonTone;
  size?: ButtonSize;
  grow?: boolean; // hover:scale-105
  block?: boolean; // w-full
  variant?: ButtonVariant; // устаревшее
}
