import { IValidation, IValidationError } from "../interfaces/validation";

class ValidationError implements IValidationError {
  constructor(public error: string) {}
}

abstract class Validation implements IValidation {
  constructor(public name: string) {}

  abstract validate(value: unknown): ValidationError;
}

export class StringValidation extends Validation {
  constructor(
    name: string,
    public options: { maxLength?: number; exactLength?: number; allLowerCase?: boolean; allUpperCase?: boolean; regex?: RegExp }
  ) {
    super(name);
  }

  validate(value: string): Array<ValidationError> {
    let errors: Array<ValidationError> = [];
    if (this.options.maxLength && value.length > this.options.maxLength) {
      errors.push(new ValidationError(`Must not be longer than ${this.options.maxLength} characters`));
    }

    if (this.options.exactLength && value.length != this.options.exactLength) {
      errors.push(new ValidationError(`Must be exactly ${this.options.exactLength} characters`));
    }
  }
}
