import HttpException from "./HttpException";

export default class CredentialsIncorrentException extends HttpException {
  constructor() {
    super(401, "Wrong credentials provided");
  }
}
