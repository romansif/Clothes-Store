export interface UserDataUpdate {
  name?: string;
  surName?: string;
  phone?: string;
  email?: string;
}

export type EditUserPayload = {
  dataToUpdate: UserDataUpdate;
  type: string;
};
