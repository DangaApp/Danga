import HttpException from "./HttpException";

export default class UsernameAlreadyExistsException extends HttpException {
  constructor(username: string) {
    super(400, `The username: ${username} already exists`);
  }
}
