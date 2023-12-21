export default abstract class Task {
  protected name: string;
  protected description: string;
  protected cron: string;

  constructor(name: string, description: string, cron: string) {
    this.name = name;
    this.description = description;
    this.cron = cron;
  }

  public abstract run(): void;

  get Name() {
    return this.name;
  }

  get Description() {
    return this.description;
  }

  get Cron() {
    return this.cron;
  }
}
