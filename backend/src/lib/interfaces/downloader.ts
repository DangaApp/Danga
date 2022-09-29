export interface IJobState {
  activeDownload: boolean;

  completed: boolean;
  completedAt?: number;

  errored: boolean;
  erroredAt?: number;
  errorReason?: string;
}

export interface IPageQueueState {
  queueLength: number;
  allComplete: boolean;
  activeDownload: boolean;

  jobStates: Array<IJobState>;
}
