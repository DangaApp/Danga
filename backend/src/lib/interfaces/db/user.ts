export interface IUser {
  username: string;
  hashedPassword: string;
  creationDate: Number;
  permissions: Array<number>;
}
