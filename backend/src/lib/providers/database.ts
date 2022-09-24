import Enmap from "enmap";
import "../types/enmap/index";
export default abstract class Database {
  protected db: Enmap;
  private schemaKeyName = "version";

  constructor(protected name: string, protected schemaVersion: number, protected convertToNewSchema: Function) {
    this.db = new Enmap({ name: name });
    if (!this.hasSchemaVersion()) {
      this.db.set(this.schemaKeyName, this.schemaVersion);
    } else if (this.getCurrentSchemaVersion() < this.schemaVersion) {
      // The database is using an older schema
      this.convertToNewSchema();
    }
  }

  export(): string {
    return this.db.export();
  }

  import(data: string, clear: boolean = false): void {
    this.db.import(data, true, clear);
  }

  getCurrentSchemaVersion(): number {
    return this.db.get(this.schemaKeyName);
  }

  private hasSchemaVersion(): boolean {
    return this.db.has(this.schemaKeyName);
  }
}
