import { ValidationError } from "../../validation/Validation";

export enum ArchiveFileEndings {
  CBR = ".cbr",
  CBZ = ".cbz",
  CB7 = ".cb7",
}

export class SettingsValidationErrors {
  constructor(public settingKey: string, public errors: Array<ValidationError>) {}
}

export class Setting {
  constructor(public name: string, public value: any) {}
}
