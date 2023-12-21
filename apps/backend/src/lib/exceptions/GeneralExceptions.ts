export class MissingAccessTokenSecretException extends Error {
  constructor() {
    super("ACCESS_TOKEN_SECRET needs to be set in your environment!");
  }
}
