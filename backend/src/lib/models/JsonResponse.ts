import { IJsonResponse } from "../interfaces/jsonResponse";

export default class JsonResponse implements IJsonResponse {
  success: boolean;
  data: {};
  message: string;

  constructor(success: boolean, arg: string | {}) {
    this.success = success;

    if (typeof arg == "string") {
      this.message = arg;
      this.data = {};
    } else {
      this.message = "";
      this.data = arg;
    }
  }
}
