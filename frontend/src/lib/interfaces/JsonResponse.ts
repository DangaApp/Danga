export default interface IJsonResponse {
  status: number;
  success: boolean;
  message?: string;
  data?: any;
}