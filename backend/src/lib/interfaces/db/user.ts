export interface IUser {
  id: string;
  username: string;
  hashedPassword: string;
  creationDate: Number;
  permissions: Array<number>;
}
