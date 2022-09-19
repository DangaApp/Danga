import {
  IValidation,
  IValidationError,
  IStringValidationOptions,
  INumberValidationOptions,
  VALIDATION_KINDS,
} from "../interfaces/validation";

import { InvalidValidationInputException } from "../exceptions/GeneralExceptions";

class ValidationError implements IValidationError {
  constructor(public error: string) {}
}

abstract class Validation implements IValidation {
  constructor(public options: IStringValidationOptions | INumberValidationOptions) {}

  abstract validate(value: unknown): Array<ValidationError>;
}

class StringValidation extends Validation {
  constructor(options: IStringValidationOptions) {
    super(options);
  }

  validate(value: string): Array<ValidationError> {
    if (this.options.kind != VALIDATION_KINDS.STRING) {
      throw new InvalidValidationInputException();
    }

    let errors: Array<ValidationError> = [];
    if (this.options.maxLength && value.length > this.options.maxLength) {
      errors.push(new ValidationError(`Must not be longer than ${this.options.maxLength} characters`));
    }

    if (this.options.exactLength && value.length != this.options.exactLength) {
      errors.push(new ValidationError(`Must be exactly ${this.options.exactLength} characters`));
    }

    if (this.options.minimumLength && value.length < this.options.minimumLength) {
      errors.push(new ValidationError(`Must not be less than ${this.options.minimumLength}`));
    }

    if (this.options.allLowerCase) {
      const lowercaseRegex: RegExp = /^[a-z]*$/;
      const match = value.match(lowercaseRegex)?.length == 1 ? true : false;
      if (!match) {
        errors.push(new ValidationError(`Must be all lowercase`));
      }
    }

    if (this.options.allUpperCase) {
      const uppercaseRegex: RegExp = /^[A-Z]*$/;
      const match = value.match(uppercaseRegex)?.length == 1 ? true : false;
      if (!match) {
        errors.push(new ValidationError(`Must be all uppercase`));
      }
    }

    if (this.options.regex) {
      const match = value.match(this.options.regex);
      if (!match) {
        errors.push(new ValidationError(`Incorrect format`));
      }
    }

    return errors;
  }
}

class NumberValidation extends Validation {
  constructor(options: INumberValidationOptions) {
    super(options);
  }

  validate(value: number): Array<ValidationError> {
    if (this.options.kind != VALIDATION_KINDS.NUMBER) {
      throw new InvalidValidationInputException();
    }

    let errors: Array<ValidationError> = [];

    if (this.options.minValue && value < this.options.minValue) {
      errors.push(new ValidationError(`Must be greater than or equal to ${this.options.minValue}`));
    }

    if (this.options.maxValue && value > this.options.maxValue) {
      errors.push(new ValidationError(`Must be less than or equal to ${this.options.maxValue}`));
    }

    if (this.options.wholeNumber && value % 1 != 0) {
      errors.push(new ValidationError(`Must be a whole number`));
    }

    return errors;
  }
}

export function validate(value: unknown, options: IStringValidationOptions | INumberValidationOptions): Array<ValidationError> {
  if (typeof value == "string" && options.kind == "string") {
    return new StringValidation(options).validate(value);
  } else if (typeof value == "number" && options.kind == "number") {
    return new NumberValidation(options).validate(value);
  }
  throw new InvalidValidationInputException();
}
