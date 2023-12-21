export interface IUser {
  username: string;
  hashedPassword: string;
  creationDate: number;
  permissions: Array<number>;
}
