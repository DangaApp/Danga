import Enmap from "enmap";
export default abstract class Database {
  protected db: Enmap;
  private schemaKeyName = "version";

  constructor(protected name: string, protected schemaVersion: number, protected convertToNewSchema: () => void) {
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

  import(data: string, clear = false): void {
    this.db.import(data, true, clear);
  }

  getAllValuesExceptSchema(): Array<any> {
    const arr = Array.from(this.db);
    let index = -1;
    for (let i = 0; i < arr.length; i++) {
      if (arr[i][0] == this.schemaKeyName) {
        index = i;
        break;
      }
    }
    arr.splice(index, 1);

    return arr.map((val) => val[1]);
  }

  getAllKeysAndValues(): Array<{ key: string | number; value: any }> {
    const arr = Array.from(this.db);
    return arr.map((val) => {
      return { key: val[0], value: val[1] };
    });
  }

  getCurrentSchemaVersion(): number {
    return this.db.get(this.schemaKeyName);
  }

  removeAllExceptSchemaVersion() {
    const keys = Array.from(this.db.keys());
    keys.forEach((key) => {
      if (key != this.schemaKeyName) {
        this.db.delete(key);
      }
    });
  }

  private hasSchemaVersion(): boolean {
    return this.db.has(this.schemaKeyName);
  }
}
