export interface IValidation {
  options: unknown;
}

export interface IValidationError {
  error: string;
}

export interface IStringValidationOptions {
  kind: "string";
  minimumLength?: number;
  maxLength?: number;
  exactLength?: number;
  allLowerCase: boolean;
  allUpperCase: boolean;
  regex: RegExp;
}

export interface INumberValidationOptions {
  kind: "number";
  minValue?: number;
  maxValue?: number;
  wholeNumber?: boolean;
}

export enum VALIDATION_KINDS {
  STRING = "string",
  NUMBER = "number",
}
