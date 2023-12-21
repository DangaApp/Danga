import {
  IValidation,
  IValidationError,
  IStringValidationOptions,
  INumberValidationOptions,
  IEnumValidationOptions,
} from "../interfaces/validation";

export class ValidationError implements IValidationError {
  constructor(public error: string) {}
}

abstract class Validation implements IValidation {
  constructor(readonly options: any) {}

  abstract validate(value: unknown): Array<ValidationError>;
}

export class StringValidation extends Validation {
  constructor(options: IStringValidationOptions) {
    super(options);
  }

  validate(value: string): Array<ValidationError> {
    const errors: Array<ValidationError> = [];
    if (this.options.maximumLength && value.length > this.options.maximumLength) {
      errors.push(new ValidationError(`Must not be longer than ${this.options.maximumLength} characters`));
    }

    if (this.options.exactLength && value.length != this.options.exactLength) {
      errors.push(new ValidationError(`Must be exactly ${this.options.exactLength} characters`));
    }

    if (this.options.minimumLength && value.length < this.options.minimumLength) {
      errors.push(new ValidationError(`Must not be less than ${this.options.minimumLength}`));
    }

    if (this.options.allLowerCase) {
      const lowercaseRegex = /^[a-z]*$/;
      const match = value.match(lowercaseRegex)?.length == 1 ? true : false;
      if (!match) {
        errors.push(new ValidationError(`Must be all lowercase`));
      }
    }

    if (this.options.allUpperCase) {
      const uppercaseRegex = /^[A-Z]*$/;
      const match = value.match(uppercaseRegex)?.length == 1 ? true : false;
      if (!match) {
        errors.push(new ValidationError(`Must be all uppercase`));
      }
    }

    if (this.options.regex) {
      const match = value.match(this.options.regex);
      if (!match) {
        let errorStr = "Incorrect format";
        if (this.options.regexReason) {
          errorStr = this.options.regexReason;
        }
        errors.push(new ValidationError(errorStr));
      }
    }

    return errors;
  }
}

export class NumberValidation extends Validation {
  constructor(options: INumberValidationOptions) {
    super(options);
  }

  validate(value: number): Array<ValidationError> {
    const errors: Array<ValidationError> = [];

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

export class EnumValidation extends Validation {
  constructor(options: IEnumValidationOptions) {
    super(options);
  }

  validate(value: any): Array<ValidationError> {
    const errors: Array<ValidationError> = [];

    if (!Object.values(this.options.enum).includes(value)) {
      const keyStr = Object.keys(this.options.enum).join(", ");
      errors.push(new ValidationError(`Must be either ${keyStr}`));
    }

    return errors;
  }
}

export class UsernameValidation extends StringValidation {
  constructor() {
    super({
      minimumLength: 4,
      maximumLength: 15,
      regex: /^[a-zA-Z][a-zA-Z0-9]*/,
      regexReason: "Only alphanumeric characters allowed",
    });
  }
}

export class PasswordValidation extends StringValidation {
  constructor() {
    super({
      regex: /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{8,}$/,
      regexReason: "Must be at least 8 characters and have both a letter and a number",
    });
  }
}
