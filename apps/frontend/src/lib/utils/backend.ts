import Stumper from 'stumper';
import axios, { type AxiosResponse } from 'axios';

import type IJsonResponse from '../interfaces/JsonResponse';

export default abstract class Backend {
  private static hostname = '192.168.1.4';
  private static port = '5000';
  private static cookie = '';

  private static axiosInstance = axios.create({
    withCredentials: true,
    validateStatus: (status) => {
      return status < 500 && status != 404;
    },
  });

  static async login(username: string, password: string): Promise<boolean> {
    try {
      const url = this.createURL('/auth/login');
      const response = await this.axiosInstance.post(url, {
        username: username,
        password: password,
      });

      this.cookie = response.headers['set-cookie']?.toString() || '';
      const parsedRes = this.parseResponse(response);

      if (parsedRes.message == 'User is already signed in') {
        return true;
      }

      return parsedRes.success || false;
    } catch (error) {
      Stumper.error(error, 'loginRequest');
    }
    return false;
  }

  static async getRequest(
    endpoint: string,
    queries?: IQuery
  ): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await this.axiosInstance.get(url, {
        params: queries,
        headers: { cookie: this.cookie },
      });
      return this.parseResponse(response);
    } catch (error) {
      Stumper.error(error, 'getRequest');
    }
  }

  static async postRequest(
    endpoint: string,
    body: IBody
  ): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await this.axiosInstance.post(url, body);
      return this.parseResponse(response);
    } catch (error) {
      Stumper.error(error, 'postRequest');
    }
  }

  static async deleteRequest(
    endpoint: string,
    body: IBody
  ): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await this.axiosInstance.delete(url, { data: body });
      return this.parseResponse(response);
    } catch (error) {
      Stumper.error(error, 'deleteRequest');
    }
  }

  static async patchRequest(
    endpoint: string,
    body: IBody
  ): Promise<IJsonResponse | undefined> {
    try {
      const url = this.createURL(endpoint);
      const response = await this.axiosInstance.patch(url, { data: body });
      return this.parseResponse(response);
    } catch (error) {
      Stumper.error(error, 'patchRequest');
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
      data: res.data.data,
    };
  }
}

interface IBody {
  [key: string]: any;
}

interface IQuery {
  [key: string]: string | number;
}
