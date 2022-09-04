import { Task } from "../Task";

export class FileScannerTask extends Task {
  constructor() {
    super("File Scanner", "Checks the file system for downloaded managas", "0 0 * * * *");
  }
  run(): void {}
}
