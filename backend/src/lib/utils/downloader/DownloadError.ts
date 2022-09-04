export class DownloadError {
  name: string;
  constructor(
    public url: string,
    public errorName: string,
    public errorMessage: string,
    public timeOfError: number,
    name: string = ""
  ) {
    this.name = name;
  }

  set Name(newName: string) {
    this.name = newName;
  }
}
