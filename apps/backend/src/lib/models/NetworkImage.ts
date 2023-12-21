import INetworkImage from "../interfaces/networkImage";

export default class NetworkImage implements INetworkImage {
  private readonly proxyBaseUrl = "http://192.168.1.4:4040/image";

  readonly proxyUrl: string;

  constructor(public originalUrl: string) {
    this.proxyUrl = `${this.proxyBaseUrl}/${this.originalUrl}`;
  }
}
