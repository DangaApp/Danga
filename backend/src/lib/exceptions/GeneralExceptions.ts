export class MissingAccessTokenSecretException extends Error {
  constructor() {
    super("ACCESS_TOKEN_SECRET needs to be set in your environment!");
  }
}

export class InvalidSourceException extends Error {
  constructor(sourceName: string) {
    super(`Could not find source with name: ${sourceName}`);
  }
}

export class QueueCreationException extends Error {
  constructor(queueName: string) {
    super(`Failed to create a new queue with the name: ${queueName}`);
  }
}

export class NoQueueFoundException extends Error {
  constructor(searchType: string, searchValue: any) {
    super(`There is no queue with the ${searchType}: ${searchValue}`);
  }
}

export class NamingFormatIndentifierNotFoundException extends Error {
  constructor(identifier: string) {
    super(`There is no indentifier: ${identifier}`);
  }
}

export class InvalidValidationInputException extends Error {
  constructor() {
    super("Invalid validation input");
  }
}

export class InvalidDatabaseNameException extends Error {
  constructor(dbName: string) {
    super(`The database ${dbName} does not exist`);
  }
}

export class InvalidNotificationTypesException extends Error {
  constructor() {
    super("Invalid notification type");
  }
}
