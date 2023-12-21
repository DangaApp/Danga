import schedule from "node-schedule";

import { FileScannerTask } from "./tasks/FileScannerTask";
import Stumper from "stumper";

export class Tasks {
  static instance: Tasks;

  private tasks: Array<any> = [FileScannerTask];
  private jobs: Array<schedule.Job> = [];

  private constructor() {}

  static getInstance(): Tasks {
    if (!Tasks.instance) {
      Tasks.instance = new Tasks();
    }
    return Tasks.instance;
  }

  createTaskJobs(): void {
    for (let i = 0; i < this.tasks.length; i++) {
      const task = new this.tasks[i]();
      const job = schedule.scheduleJob(task.Cron, task.run);
      this.jobs.push(job);

      job.on("run", () => {
        Stumper.info(`Starting task: ${task.Name}`);
      });

      job.on("canceled", () => {
        Stumper.warning(`Task ${task.Name} cancelled!`);
      });

      job.on("error", (err) => {
        Stumper.error(`Task ${task.Name} error: ${err}`);
      });

      job.on("success", () => {
        Stumper.info(`Task ${task.Name} completed successfully!`);
      });
    }
  }
}
