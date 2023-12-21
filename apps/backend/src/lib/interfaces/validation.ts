export interface IValidation {
  options: unknown;
}

export interface IValidationError {
  error: string;
}

export interface IStringValidationOptions {
  minimumLength?: number;
  maximumLength?: number;
  exactLength?: number;
  allLowerCase?: boolean;
  allUpperCase?: boolean;
  regex?: RegExp;
  regexReason?: string;
}

export interface INumberValidationOptions {
  minValue?: number;
  maxValue?: number;
  wholeNumber?: boolean;
}

export interface IEnumValidationOptions {
  enum: any;
}
