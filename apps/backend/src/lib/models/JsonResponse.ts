import { IJsonResponse } from "../interfaces/jsonResponse";

export default class JsonResponse implements IJsonResponse {
  success: boolean;
  data: unknown;
  message: string;

  constructor(success: boolean, arg: string | unknown, arg2?: string | unknown) {
    this.success = success;

    if (typeof arg == "string") {
      this.message = arg;
      if (arg2 && typeof arg2 != "string") {
        this.data = arg2;
      } else {
        this.data = {};
      }
    } else {
      if (arg2 && typeof arg2 == "string") {
        this.message = arg2;
      } else {
        this.message = "";
      }
      this.data = arg;
    }
  }
}
