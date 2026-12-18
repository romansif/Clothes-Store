export interface ProductColor {
  hex: string;
  colorName: string;
}

export interface AddForm {
  colors: ProductColor;
  sizes: string;
}

export interface AddFormErrorMessage {
  colors: string;
  sizes: string;
}
