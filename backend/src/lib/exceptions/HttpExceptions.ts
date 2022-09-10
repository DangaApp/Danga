class HttpException extends Error {
  constructor(public status: number, public message: string) {
    super(message);
  }
}

export class CredentialsIncorrentException extends HttpException {
  constructor() {
    super(401, "Invalid username or password");
  }
}

export class AuthenticationTokenMissingException extends HttpException {
  constructor() {
    super(401, "Authentication token missing");
  }
}

export class UsernameAlreadyExistsException extends HttpException {
  constructor(username: string) {
    super(400, `The username: ${username} already exists`);
  }
}

export class UserAlreadyAuthenticatedException extends HttpException {
  constructor() {
    super(400, "User is already authenticated");
  }
}
