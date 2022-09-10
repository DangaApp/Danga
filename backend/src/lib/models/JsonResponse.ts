import IJsonResponse from "../interfaces/jsonResponse";

export default class JsonResponse implements IJsonResponse {
  constructor(public success: boolean, public message: string) {}
}
