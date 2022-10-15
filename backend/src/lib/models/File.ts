import p from "path";

export default class File {
  readonly path: string;
  readonly fileName: string;

  constructor(path: string, fileName: string) {
    this.path = path;
    this.fileName = fileName;
  }

  toString() {
    return `Path: ${p.join(this.path, this.fileName)}`;
  }
}
