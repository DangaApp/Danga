export {};

declare global {
  namespace Express {
    interface User {
      permissions: Array<number>;
    }
  }
}
