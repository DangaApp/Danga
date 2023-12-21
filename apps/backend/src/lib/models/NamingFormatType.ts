import { INamingFormatType } from "../interfaces/namingFormatType";

export default class NamingFormatType implements INamingFormatType {
  constructor(public name: string, public identifier: string, public description: string) {}
}
