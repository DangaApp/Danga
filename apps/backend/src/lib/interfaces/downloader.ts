export interface IJobState {
  activeDownload: boolean;

  completed: boolean;
  completedAt?: number;

  errored: boolean;
  erroredAt?: number;
  errorReason?: string;
}

export interface IJobInfo {
  name: string;
  url: string;
  downloadDir: string;

  state: IJobState;
}

export interface IPageQueueState {
  queueLength: number;
  allComplete: boolean;
  activeDownload: boolean;

  jobStates: Array<IJobState>;
}

export interface IPageQueueInfo {
  name: string;
  createDate: number;

  queueLength: number;
  allComplete: boolean;
  activeDownload: boolean;

  jobInfos: Array<IJobInfo>;
}
