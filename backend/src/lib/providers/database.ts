import Enmap from "enmap";
import "../types/enmap/index";
export default abstract class Database {
  protected db: Enmap;

  constructor(private name: string) {
    this.db = new Enmap({ name: name });
  }

  export(): string {
    return this.db.export();
  }

  import(data: string, clear: boolean = false): void {
    this.db.import(data, true, clear);
  }
}
