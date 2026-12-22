import { useInformationFormStore } from "@/entities/checkout-information";

export type InformationFormVariant = "default" | "error";

export interface InformationForm {
  addressName?: string;
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  country: string;
  stateRegion: string;
  address: string;
  city: string;
  postalCode: string;
}

export interface InformationFormErrorMessage {
  email: string;
  phone: string;
  firstName: string;
  lastName: string;
  country: string;
  stateRegion: string;
  address: string;
  city: string;
  postalCode: string;
}

export type Information = ReturnType<typeof useInformationFormStore>["form"];
