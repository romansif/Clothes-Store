import { z } from "zod";

export const addContactInfoSchema = z.object({
  email: z.string().trim().min(1, "validation.emailRequired"),

  phone: z.string().trim().min(1, "validation.phoneRequired"),

  firstName: z.string().trim().min(1, "validation.firstNameRequired"),

  lastName: z.string().trim().min(1, "validation.lastNameRequired"),

  country: z.string().trim().min(1, "validation.countryRequired"),

  stateRegion: z.string().trim().min(1, "validation.stateRequired"),

  address: z.string().trim().min(1, "validation.addressRequired"),

  city: z.string().trim().min(1, "validation.cityRequired"),

  postalCode: z.string().trim().min(1, "validation.postalCodeRequired"),
});
