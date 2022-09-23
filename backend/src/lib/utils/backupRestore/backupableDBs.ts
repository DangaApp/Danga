// There is no point in backing up the localManga db since it gets blown away every time there is a scan
export enum BACKUPABLE_DBS {
  SETTINGS = "settings",
  USERS = "users",
  WATCHED_MANGAS = "watchedManga",
}
