import Logger from "./Logger";
import axios, { type AxiosResponse } from "axios";

import type IJsonResponse from "$lib/interfaces/JsonResponse";


export default abstract class Backend {
  private static hostname = "192.168.1.4";
  private static port = "5000";

  static async getRequest(endpoint: string, queries?: IQuery): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await axios.get(url, {params: queries});
      return this.parseResponse(response);
    } catch(error) {
      Logger.error(error, "getRequest");
    }
  }

  static async postRequest(endpoint: string, body: IBody): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await axios.post(url, body);
      return this.parseResponse(response);
    } catch(error) {
      Logger.error(error, "postRequest");
    }
  }

  static async deleteRequest(endpoint: string, body: IBody): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await axios.delete(url, {data: body});
      return this.parseResponse(response);
    } catch(error) {
      Logger.error(error, "deleteRequest");
    }
  }

  static async patchRequest(endpoint: string, body: IBody): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await axios.patch(url, {data: body});
      return this.parseResponse(response);
    } catch(error) {
      Logger.error(error, "patchRequest");
    }
  }

  
  private static createURL(endpoint: string): string {
    return `http://${this.hostname}:${this.port}/api${endpoint}`;
  }

  private static parseResponse(res: AxiosResponse<any, any>): IJsonResponse {
    return {
      status: res.status,
      success: res.data.success,
      message: res.data.message,
      data: res.data.data
    };
  }
}

interface IBody {
  [key: string]: any;
}

interface IQuery {
  [key: string]: string | number;
}